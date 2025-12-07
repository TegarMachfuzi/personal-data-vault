import { NextRequest } from 'next/server';
import { authenticate } from '@/lib/auth/middleware';
import { successResponse, errorResponse } from '@/lib/utils/response';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const auth = authenticate(request);
  if (auth instanceof Response) return auth;

  try {
    const files = await prisma.file.findMany({
      where: { userId: parseInt(auth.userId) },
      orderBy: { uploadedAt: 'desc' }
    });

    return successResponse({ 
      data: files.map(f => ({
        id: f.id.toString(),
        name: f.name,
        type: f.type || '',
        size: Number(f.size),
        url: f.url,
        uploadedAt: f.uploadedAt.toISOString()
      }))
    });
  } catch (error) {
    return errorResponse('Failed to fetch files', 500);
  }
}

export async function POST(request: NextRequest) {
  const auth = authenticate(request);
  if (auth instanceof Response) return auth;

  try {
    const { name, type, size, url } = await request.json();

    if (!name || !url) {
      return errorResponse('Name and URL required', 400);
    }

    const file = await prisma.file.create({
      data: {
        userId: parseInt(auth.userId),
        name,
        type: type || '',
        size: BigInt(size || 0),
        url
      }
    });

    return successResponse({ 
      message: 'File created',
      file: {
        id: file.id.toString(),
        name: file.name,
        type: file.type || '',
        size: Number(file.size),
        url: file.url,
        uploadedAt: file.uploadedAt.toISOString()
      }
    }, 201);
  } catch (error) {
    return errorResponse('Failed to create file', 500);
  }
}
