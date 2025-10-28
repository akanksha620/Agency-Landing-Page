import React from 'react'
import IconDesign from '../../assets/images/icon-design.svg'
import IconDev from '../../assets/images/icon-dev.svg'
import IconBrand from '../../assets/images/icon-brand.svg'

const services = [
  {id:1, title:'Product Design', desc:'UX/UI design for web & mobile.', icon:IconDesign},
  {id:2, title:'Web Development', desc:'Fast, accessible frontends and APIs.', icon:IconDev},
  {id:3, title:'Branding', desc:'Identity, naming and positioning.', icon:IconBrand},
]

export default function Services(){
  return (
    <section id="services" className="py-12">
      <h2 className="text-3xl font-semibold mb-6">What we do</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {services.map(s => (
          <div key={s.id} className="bg-white rounded-xl p-6 shadow-sm">
            <img src={s.icon} alt="" className="h-12 mb-4" />
            <h3 className="font-medium text-lg">{s.title}</h3>
            <p className="text-gray-600 mt-2">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
