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
    const fileId = parseInt(id);
    const file = await prisma.file.findUnique({ where: { id: fileId } });

    if (!file || file.userId !== parseInt(auth.userId)) {
      return errorResponse('File not found', 404);
    }

    await prisma.file.delete({ where: { id: fileId } });
    return successResponse({ message: 'File deleted' });
  } catch (error) {
    return errorResponse('Failed to delete file', 500);
  }
}
