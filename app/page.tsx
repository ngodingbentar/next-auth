// app/page.tsx
"use client" // Wajib gunakan ini karena kita pakai hook useSession

import { useSession, signIn, signOut } from "next-auth/react"

export default function Home() {
  const { data: session } = useSession()

  if (session) {
    return (
      <div className="p-10">
        <p>Selamat datang, {session.user?.name}!</p>
        <p>Email: {session.user?.email}</p>
        <img 
          src={session.user?.image || ""} 
          alt="Profile" 
          className="w-10 h-10 rounded-full mb-4" 
        />
        <button 
          onClick={() => signOut()}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Sign out
        </button>
      </div>
    )
  }

  return (
    <div className="p-10">
      <p>Anda belum login.</p>
      <button 
        onClick={() => signIn("google")}
        className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
      >
        Sign in with Google
      </button>
    </div>
  )
}