// src/app/contact/page.tsx
'use client'

import React from 'react'

const Contact = () => {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-4">Contact Us</h2>
      <p className="text-gray-700 mb-4">Have a question or need assistance? Reach out to us!</p>
      <form className="space-y-4 max-w-md">
        <input type="text" placeholder="Name" className="w-full px-4 py-2 border rounded" />
        <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded" />
        <textarea placeholder="Message" rows={4} className="w-full px-4 py-2 border rounded" />
        <button type="submit" className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600">Send</button>
      </form>
    </div>
  )
}

export default Contact
