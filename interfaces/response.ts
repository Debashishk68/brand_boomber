
import { NextResponse } from "next/server";

export function successResponse(
  message: string,
  status: number = 200,
  data?: unknown
) {
  return NextResponse.json(
    {
      success: true,
      message,
      ...(data !== undefined && { data }),
    },
    { status }
  );
}

export function errorResponse(
  message: string,
  status: number = 400
) {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    { status }
  );
}
