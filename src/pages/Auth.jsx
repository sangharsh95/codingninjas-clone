import React from 'react'

export default function Auth(){
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold">Sign in</h2>
        <form className="mt-4 space-y-4">
          <input className="w-full border rounded px-3 py-2" placeholder="Email" />
          <input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" />
          <button className="w-full py-2 bg-accent text-white rounded">Sign in</button>
        </form>
        <div className="mt-4 text-sm text-gray-500">New? <a href="#" className="text-accent">Create account</a></div>
      </div>
    </section>
  )
}
