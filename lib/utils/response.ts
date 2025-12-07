import { NextResponse } from 'next/server';

export const errorResponse = (message: string, status = 400) => {
  return NextResponse.json({ error: message }, { status });
};

export const successResponse = (data: any, status = 200) => {
  return NextResponse.json(data, { status });
};
