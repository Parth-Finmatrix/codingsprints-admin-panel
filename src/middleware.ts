import { NextResponse } from "next/server";
import authConfig from "./utils/auth/auth.config";
import NextAuth from "next-auth";

const publicRoutes = ["/auth/login", "/auth/register", "/auth/forgot-password"];

const { auth } = NextAuth(authConfig);

export default auth(async (requset) => {
  const session = requset.auth;
  const { pathname } = requset.nextUrl;
  console.log("Middleware Token:", session);

  const accessToken = requset.cookies.get("accessToken")?.value;
  console.log("Access Token:", accessToken);

  // 1️⃣ If user is NOT logged in AND route is NOT public → redirect to login
  const isPublic = publicRoutes.some((p) => pathname.startsWith(p));

  if (!session?.user && !isPublic) {
    const loginUrl = new URL("/auth/login", requset.url);
    return NextResponse.redirect(loginUrl);
  }

  // 2️⃣ If user IS logged in and tries to access public routes → redirect to dashboard based on ROLE
  if (session?.user && isPublic) {
    // const role = session.user.role;
    let redirectTo = "";

    if (session?.user?.isAdmin) redirectTo = "/admin/tutorials/dashboard";

    // if (session?.user?.isUser) redirectTo = "/merchant/dashboard";

    const url = new URL(redirectTo, requset.url);
    return NextResponse.redirect(url);
  }

  // 3️⃣ Allow access to other routes
  return NextResponse.next();

  // if (!requset.auth) {
  //   const url = requset.url.replace(requset.nextUrl.pathname, '/');
  //   return Response.redirect(url);
  // }
});

// export const config = { matcher: ['/dashboard/:path*'] };

export const config = {
  matcher: [
    // Match all paths except those starting with:
    // - api (API routes)
    // - _next/static (static files)
    // - _next/image (image optimization)
    // - favicon.ico
    // - Any file with an extension (e.g., .jpg, .png, .svg, etc.)
    // '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'
    "/((?!api|_next|static|.*\\..*).*)",
  ],
};

// import { NextResponse } from "next/server";
// import authConfig from "./utils/auth/auth.config";
// import NextAuth from "next-auth";

// const publicRoutes = ["/auth/login", "/auth/register", "/auth/forgot-password"];

// const { auth } = NextAuth(authConfig);

// export default auth(async (requset) => {
//   const session = requset.auth;
//   const { pathname } = requset.nextUrl;
//   console.log("Middleware Token:", session);

//   const accessToken = requset.cookies.get("accessToken")?.value;
//   console.log("Access Token:", accessToken);

//   // 1️⃣ If user is NOT logged in AND route is NOT public → redirect to login
//   const isPublic = publicRoutes.some((p) => pathname.startsWith(p));

//   if (!session?.user && !isPublic) {
//     const loginUrl = new URL("/auth/login", requset.url);
//     return NextResponse.redirect(loginUrl);
//   }

//   // 2️⃣ If user IS logged in and tries to access public routes → redirect to dashboard based on ROLE
//   if (session?.user && isPublic) {
//     // const role = session.user.role;
//     let redirectTo = "";

//     if (session?.user?.isAdmin) redirectTo = "/admin/tutorials/dashboard";

//     // if (session?.user?.isUser) redirectTo = "/merchant/dashboard";

//     const url = new URL(redirectTo, requset.url);
//     return NextResponse.redirect(url);
//   }

//   // 3️⃣ Allow access to other routes
//   return NextResponse.next();

//   // if (!requset.auth) {
//   //   const url = requset.url.replace(requset.nextUrl.pathname, '/');
//   //   return Response.redirect(url);
//   // }
// });

// // export const config = { matcher: ['/dashboard/:path*'] };

// export const config = {
//   matcher: [
//     // Match all paths except those starting with:
//     // - api (API routes)
//     // - _next/static (static files)
//     // - _next/image (image optimization)
//     // - favicon.ico
//     // - Any file with an extension (e.g., .jpg, .png, .svg, etc.)
//     // '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'
//     "/((?!api|_next|static|.*\\..*).*)",
//   ],
// };
