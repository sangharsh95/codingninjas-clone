import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero(){
  return (
    <section className="bg-gradient-to-r from-white via-white to-gray-50 py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold">Upskill with job-focused courses</h1>
          <p className="mt-4 text-gray-600">Practice with coding problems, projects & live doubt support. Programs designed by industry mentors.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/courses" className="px-6 py-3 bg-accent text-white rounded-md">Explore Courses</Link>
            <a href="#" className="px-6 py-3 border rounded-md">Talk to counsellor</a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-full max-w-lg bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold">Popular Programs</h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-700">
              <li>Data Structures & Algorithms (C++)</li>
              <li>Front End Web Development</li>
              <li>Full Stack Web Development</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
