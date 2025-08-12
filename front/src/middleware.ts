import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const userSession = request.cookies.get("userSession")?.value;

  if ((pathname === "/dashboard" || pathname === "/cart") && !userSession) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if ((pathname === "/login" || pathname === "/register") && userSession) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}