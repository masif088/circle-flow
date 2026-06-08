import { withAuth } from "next-auth/middleware";
import { pagesOptions } from "./app/api/auth/[...nextauth]/pagesOptions";

export const proxy = withAuth({
  pages: {
    ...pagesOptions,
  },
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|assets|images|auth|authentication).*)',],
};