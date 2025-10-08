import React from 'react'
import Hero from '../components/Hero'
import CourseCard from '../components/CourseCard'

const sampleCourses = [
  {id: 'ds-algo', title: 'Data Structures & Algorithms', desc: 'Learn DSA from scratch', duration: '6 months'},
  {id: 'frontend', title: 'Front End Web Dev', desc: 'HTML, CSS, JS, React', duration: '4 months'},
  {id: 'fullstack', title: 'Full Stack Web Dev', desc: 'MERN + Projects', duration: '8 months'},
]

export default function Home(){
  return (
    <div>
      <Hero />
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Programs for you</h2>
          <a href="#" className="text-sm text-gray-500">See all</a>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleCourses.map(c => <CourseCard key={c.id} course={c} />)}
        </div>
      </section>
    </div>
  )
}
