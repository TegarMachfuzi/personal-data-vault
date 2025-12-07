import { NextRequest } from 'next/server';
import { authenticate } from '@/lib/auth/middleware';
import { successResponse, errorResponse } from '@/lib/utils/response';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = authenticate(request);
  if (auth instanceof Response) return auth;

  try {
    const { id } = await params;
    const accessId = parseInt(id);
    const access = await prisma.accessControl.findUnique({
      where: { id: accessId },
      include: { file: true }
    });

    if (!access || access.file.userId !== parseInt(auth.userId)) {
      return errorResponse('Access not found', 404);
    }

    await prisma.accessControl.delete({ where: { id: accessId } });
    return successResponse({ message: 'Access revoked' });
  } catch (error) {
    return errorResponse('Failed to revoke access', 500);
  }
}
