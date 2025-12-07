import { NextRequest } from 'next/server';
import { verifyToken } from './index';
import { errorResponse } from '@/lib/utils/response';

export function authenticate(request: NextRequest): { userId: string } | Response {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader?.startsWith('Bearer ')) {
    return errorResponse('Unauthorized', 401);
  }

  const token = authHeader.substring(7);
  const payload = verifyToken(token);

  if (!payload) {
    return errorResponse('Invalid token', 401);
  }

  return payload;
}
