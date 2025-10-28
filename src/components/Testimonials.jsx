import React from 'react'
import person1 from '../../assets/images/person1.svg'
import person2 from '../../assets/images/person2.svg'
import person3 from '../../assets/images/person3.svg'

const reviews = [
  {id:1, name:'Amit Sharma', role:'CEO, StartupX', text:'Amazing work! Our conversion rate improved 40% after the redesign.', img:person1},
  {id:2, name:'Neha Singh', role:'CMO, BrandCo', text:'Creative and professional — highly recommended.', img:person2},
  {id:3, name:'Rahul Verma', role:'Product Head, Apply', text:'Delivered ahead of time with excellent quality.', img:person3},
]

export default function Testimonials(){
  return (
    <section id="testimonials" className="py-12">
      <h2 className="text-3xl font-semibold mb-6">What clients say</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {reviews.map(r => (
          <div key={r.id} className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center gap-4">
              <img src={r.img} alt="" className="w-14 h-14 rounded-full" />
              <div>
                <div className="font-medium">{r.name}</div>
                <div className="text-sm text-gray-500">{r.role}</div>
              </div>
            </div>
            <p className="text-gray-600 mt-4">"{r.text}"</p>
          </div>
        ))}
      </div>
    </section>
  )
}
