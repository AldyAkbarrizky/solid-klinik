import { NextResponse, type NextRequest } from "next/server";
import { decodeSession, sessionCookieName, type DemoRole } from "@/lib/auth/demo-auth";

const accessRules: Array<{ prefix: string; roles: DemoRole[] }> = [
  { prefix: "/admin", roles: ["clinic_admin"] },
  { prefix: "/receptionist", roles: ["clinic_admin", "receptionist"] },
  { prefix: "/staff", roles: ["clinic_admin", "staff"] },
  { prefix: "/owner", roles: ["clinic_admin", "owner"] },
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const rule = accessRules.find((item) => pathname.startsWith(item.prefix));
  if (!rule) return NextResponse.next();

  const session = decodeSession(request.cookies.get(sessionCookieName)?.value);
  if (session && rule.roles.includes(session.role)) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/:path*", "/receptionist/:path*", "/staff/:path*", "/owner/:path*"],
};
