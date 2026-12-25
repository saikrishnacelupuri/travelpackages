import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { SELLING_OPEN } from "@/lib/selling";

// Each page and action checks the user itself; this only makes the sign-in state readable there.
export default SELLING_OPEN ? clerkMiddleware({ signInUrl: "/sign-in", signUpUrl: "/sell" }) : () => NextResponse.next();

// Public listing pages never need to know who's signed in.
export const config = { matcher: ["/sell/:path*", "/sign-in/:path*", "/dashboard/:path*", "/admin/:path*", "/__clerk/:path*"] };
