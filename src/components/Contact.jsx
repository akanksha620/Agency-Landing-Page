import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="py-12">
      <h2 className="text-3xl font-semibold mb-6">Get in touch</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <form className="bg-white p-6 rounded-lg shadow">
          <div className="grid gap-4">
            <input className="border rounded p-3" placeholder="Your name" />
            <input className="border rounded p-3" placeholder="Email address" />
            <textarea className="border rounded p-3" rows="5" placeholder="Message"></textarea>
            <button className="bg-blue-600 text-white px-4 py-2 rounded">Send message</button>
          </div>
        </form>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-medium mb-2">Office</h3>
          <p className="text-gray-600">123 Creative St, Mumbai, India</p>
          <p className="text-gray-600 mt-4">hello@creativeagency.com</p>
        </div>
      </div>
    </section>
  )
}
