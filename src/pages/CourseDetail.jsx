import React from 'react'
import { useParams } from 'react-router-dom'

export default function CourseDetail(){
  const { id } = useParams()
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold">{id.replace('-', ' ')} - Course Detail</h1>
          <p className="mt-4 text-gray-600">This page shows an overview, syllabus, projects and mentors for the program.</p>

          <div className="mt-8">
            <h3 className="font-semibold">Syllabus</h3>
            <ul className="mt-2 space-y-2 text-sm text-gray-700">
              <li>Module 1 - Basics</li>
              <li>Module 2 - Intermediate</li>
              <li>Module 3 - Projects</li>
            </ul>
          </div>
        </div>

        <aside className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm">Price</div>
          <div className="text-2xl font-bold mt-2">₹ 29,999</div>
          <button className="mt-4 w-full py-2 bg-accent text-white rounded">Apply Now</button>
        </aside>
      </div>
    </section>
  )
}