// app/api/auth/[...nextauth]/route.ts
import NextAuth, { AuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"

// Konfigurasi Auth
export const authOptions: AuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  // Debugging: nyalakan jika masih error
  // debug: true, 
}

// Inisialisasi NextAuth
const handler = NextAuth(authOptions)

// Export sebagai GET dan POST (standar App Router)
export { handler as GET, handler as POST }