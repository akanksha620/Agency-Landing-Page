import React from 'react'
import p1 from '../../assets/images/work1.svg'
import p2 from '../../assets/images/work2.svg'
import p3 from '../../assets/images/work3.svg'
import p4 from '../../assets/images/work4.svg'

const works = [
  {id:1, title:'Fintech Dashboard', img:p1},
  {id:2, title:'E‑commerce Redesign', img:p2},
  {id:3, title:'Marketing Campaign', img:p3},
  {id:4, title:'Mobile App UI', img:p4},
]

export default function Portfolio(){
  return (
    <section id="work" className="py-12">
      <h2 className="text-3xl font-semibold mb-6">Selected Work</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {works.map(w => (
          <div key={w.id} className="bg-white rounded-lg overflow-hidden shadow">
            <img src={w.img} alt={w.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h3 className="font-medium">{w.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
