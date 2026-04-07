import React from 'react'
import { useSelector } from 'react-redux'

function Home() {
  const { user, isAuthenticated } = useSelector((state) => state.user);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-white gap-6 text-center">
      <h1 className="text-3xl font-bold">Home Page</h1>
      {isAuthenticated && user ? (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-2">Welcome, {user.name}!</h2>
          <p className="text-gray-400">Email: {user.email}</p>
        </div>
      ) : (
        <p className="text-gray-400">You are not logged in. Please go to /auth to login.</p>
      )}
    </div>
  )
}

export default Home
