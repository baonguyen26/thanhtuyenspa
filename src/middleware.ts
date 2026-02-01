import NextAuth from "next-auth"
import authConfig from "./auth.config"

const { auth } = NextAuth(authConfig)

export default auth((req) => {
    const isLoggedIn = !!req.auth
    const isAuthRoute = req.nextUrl.pathname.startsWith("/api/auth")
    const isAdminRoute = req.nextUrl.pathname.startsWith("/admin")

    // Allow all auth API routes
    if (isAuthRoute) {
        return
    }

    // Protect Admin routes
    if (isAdminRoute && !isLoggedIn) {
        return Response.redirect(new URL("/api/auth/signin", req.nextUrl))
    }
})

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
