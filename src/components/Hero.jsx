import React from 'react'
import heroImg from '../../assets/images/agency-hero.svg'

export default function Hero(){
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center py-12">
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          We build beautiful brands & experiences
        </h1>
        <p className="text-gray-600 mb-6">
          A full-service creative agency that helps companies scale with design, branding and digital products.
        </p>
        <div className="flex gap-4">
          <a href="#contact" className="bg-blue-600 text-white px-5 py-3 rounded-lg shadow">Get Started</a>
          <a href="#work" className="border border-gray-300 px-5 py-3 rounded-lg">Our Work</a>
        </div>
      </div>
      <div className="flex justify-center">
        <img src={heroImg} alt="Agency Illustration" className="w-full max-w-lg" />
      </div>
    </section>
  )
}
