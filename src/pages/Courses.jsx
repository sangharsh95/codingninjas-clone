import React from 'react'
import CourseCard from '../components/CourseCard'

const courses = Array.from({length:9}).map((_,i)=>({
  id: `course-${i+1}`,
  title: `Course ${i+1}`,
  desc: `Short description for course ${i+1}`,
  duration: `${3 + (i%4)} months`
}))

export default function Courses(){
  return (
    <section className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-semibold">All Courses</h1>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(c => <CourseCard key={c.id} course={c} />)}
      </div>
    </section>
  )
}