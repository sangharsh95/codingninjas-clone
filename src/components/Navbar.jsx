import React, {useState} from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">CN</div>
          <div>
            <div className="text-lg font-semibold">CodingNinjas</div>
            <div className="text-xs text-gray-500">Learn, Build, Repeat</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/courses" className="text-sm hover:text-accent">Courses</Link>
          <a href="#" className="text-sm hover:text-accent">Guides</a>
          <a href="#" className="text-sm hover:text-accent">Scholarships</a>
          <Link to="/auth" className="px-4 py-2 bg-accent text-white rounded-md text-sm">Sign in</Link>
        </nav>

        <div className="md:hidden">
          <button onClick={()=>setOpen(!open)} className="p-2 rounded-md border">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden border-t">
          <div className="p-4 flex flex-col gap-3">
            <Link to="/courses">Courses</Link>
            <a href="#">Guides</a>
            <a href="#">Scholarships</a>
            <Link to="/auth" className="block">Sign in</Link>
          </div>
        </div>
      )}
    </header>
  )
}