import { NextResponse } from "next/server";

// The existing React view folders use capital letters. Keep their component
// structure intact while serving the lowercase URLs used throughout the site.
const legacyRoutePaths = {
  "/shop": "/Shop",
  "/wishlist": "/Wishlist",
  "/contact": "/Contact",
};

export function proxy(request) {
  const destination = legacyRoutePaths[request.nextUrl.pathname];

  if (destination) {
    return NextResponse.rewrite(new URL(destination, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/shop", "/wishlist", "/contact"],
};
