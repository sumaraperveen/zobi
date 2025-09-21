// src/app/page.tsx
'use client'

import React from 'react'

const Home = () => {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-4">Welcome to Our Perfume Collection</h2>
      <p className="text-gray-700 mb-6">Discover premium fragrances that suit your style and personality.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Perfume 1 */}
        <div className="p-4 border rounded shadow hover:shadow-lg transition">
          <img
            src="/ocen.jpeg"
            alt="Rose Elegance"
            className="w-full h-80 object-cover mb-4 rounded"
          />
          <h3 className="font-bold text-xl mb-2">Rose Elegance</h3>
          <p className="text-gray-600">Floral, romantic, and timeless.</p>
        </div>

        {/* Perfume 2 */}
        <div className="p-4 border rounded shadow hover:shadow-lg transition">
          <img
            src="/rose.jpeg"
            alt="Ocean Breeze"
            className="w-full h-80 object-cover mb-4 rounded"
          />
          <h3 className="font-bold text-xl mb-2">Ocean Breeze</h3>
          <p className="text-gray-600">Fresh aquatic notes for daily wear.</p>
        </div>

        {/* Perfume 3 */}
        <div className="p-4 border rounded shadow hover:shadow-lg transition">
          <img
            src="/Rose-Oud.webp"
            alt="Mystic Oud"
            className="w-full h-80 object-cover mb-4 rounded"
          />
          <h3 className="font-bold text-xl mb-2">Mystic Oud</h3>
          <p className="text-gray-600">Deep and exotic with woody tones.</p>
        </div>
      </div>
    </div>
  )
}

export default Home
