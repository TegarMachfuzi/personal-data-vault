import { NextRequest } from 'next/server';
import { authenticate } from '@/lib/auth/middleware';
import { successResponse, errorResponse } from '@/lib/utils/response';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const auth = authenticate(request);
  if (auth instanceof Response) return auth;

  try {
    const access = await prisma.accessControl.findMany({
      where: { file: { userId: parseInt(auth.userId) } },
      include: { file: true, user: { select: { id: true, email: true, name: true } } }
    });
    return successResponse({ data: access });
  } catch (error) {
    return errorResponse('Failed to load access', 500);
  }
}

export async function POST(request: NextRequest) {
  const auth = authenticate(request);
  if (auth instanceof Response) return auth;

  try {
    const { fileId, userEmail, permission } = await request.json();
    
    const file = await prisma.file.findUnique({ where: { id: fileId } });
    if (!file || file.userId !== parseInt(auth.userId)) {
      return errorResponse('File not found', 404);
    }

    const targetUser = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!targetUser) {
      return errorResponse('User not found', 404);
    }

    const access = await prisma.accessControl.create({
      data: { fileId, userId: targetUser.id, permission: permission || 'read' }
    });
    return successResponse({ data: access });
  } catch (error) {
    return errorResponse('Failed to grant access', 500);
  }
}
