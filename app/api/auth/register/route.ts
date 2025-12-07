import { NextRequest } from 'next/server';
import { hashPassword, generateToken } from '@/lib/auth';
import { errorResponse, successResponse } from '@/lib/utils/response';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { email, password, name } = await request.json();

    if (!email || !password) {
      return errorResponse('Email and password required', 400);
    }

    if (password.length < 8) {
      return errorResponse('Password must be at least 8 characters', 400);
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return errorResponse('User already exists', 409);
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { email, passwordHash, name }
    });

    const token = generateToken(user.id.toString());
    return successResponse({ token, userId: user.id.toString() }, 201);
  } catch (error) {
    return errorResponse('Registration failed', 500);
  }
}
