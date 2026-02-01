import Credentials from "next-auth/providers/credentials"
import type { NextAuthConfig } from "next-auth"

export default {
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                // Placeholder logic: In production, verify against DB password hash
                const user = { id: "1", name: "Admin User", email: "admin@example.com", role: "ADMIN" }
                return user
            }
        })
    ],
    // Add other edge-safe callbacks here
    callbacks: {
        async session({ session, token }) {
            if (token.sub && session.user) {
                session.user.id = token.sub
            }
            return session
        },
        async jwt({ token }) {
            return token
        }
    }
} satisfies NextAuthConfig
