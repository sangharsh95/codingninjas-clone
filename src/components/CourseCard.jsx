import React from 'react'
import { Link } from 'react-router-dom'

export default function CourseCard({course}){
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md">
      <div className="h-40 bg-gray-100 flex items-center justify-center"> <span className="text-gray-400">Thumbnail</span> </div>
      <div className="p-4">
        <h4 className="font-semibold">{course.title}</h4>
        <p className="text-sm text-gray-600 mt-2">{course.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-gray-700">{course.duration}</div>
          <Link to={`/courses/${course.id}`} className="text-sm text-accent">View</Link>
        </div>
      </div>
    </div>
  )
}
