import { NextRequest } from 'next/server';
import { verifyPassword, generateToken } from '@/lib/auth';
import { errorResponse, successResponse } from '@/lib/utils/response';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return errorResponse('Email and password required', 400);
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return errorResponse('Invalid credentials', 401);
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return errorResponse('Invalid credentials', 401);
    }

    const token = generateToken(user.id.toString());
    return successResponse({ token, userId: user.id.toString() });
  } catch (error) {
    return errorResponse('Login failed', 500);
  }
}
