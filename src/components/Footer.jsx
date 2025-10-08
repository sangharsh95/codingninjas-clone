import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="text-white font-bold">CodingNinjas</div>
          <p className="mt-2 text-sm">Trusted by 100k+ learners. Build skills for a tech career.</p>
        </div>
        <div>
          <div className="font-semibold">Products</div>
          <ul className="mt-2 text-sm space-y-2">
            <li>Courses</li>
            <li>Interview Prep</li>
            <li>Campus Training</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Contact</div>
          <div className="mt-2 text-sm">support@codingninjas.com</div>
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-gray-500">© {new Date().getFullYear()} CodingNinjas - Clone for learning</div>
    </footer>
  )
}