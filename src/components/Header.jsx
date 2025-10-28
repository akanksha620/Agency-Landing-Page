import React from 'react'

export default function Header(){
  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold">CreativeAgency</div>
        <nav className="hidden md:flex space-x-6 text-gray-600">
          <a href="#services" className="hover:text-gray-900">Services</a>
          <a href="#work" className="hover:text-gray-900">Work</a>
          <a href="#testimonials" className="hover:text-gray-900">Testimonials</a>
          <a href="#contact" className="hover:text-gray-900">Contact</a>
        </nav>
        <div className="md:hidden">☰</div>
      </div>
    </header>
  )
}
