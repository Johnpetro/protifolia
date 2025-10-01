import React from 'react'

function Header() {
    return (
        <div className="my-20 pt-[100px] md:pt-0">
  <div className="flex flex-col md:flex-row items-center md:justify-between max-w-7xl mx-auto gap-6">
    {/* Name */}
    <h1 className="text-4xl md:text-5xl font-serif font-extrabold barlow-condensed-extrabold bg-gradient-to-r from-purple-400 to-blue-600 bg-clip-text text-transparent">
      JohnMilambo
    </h1>

    {/* Navigation Buttons */}
    <div className="flex items-center gap-4 border border-gray-700 rounded-full px-4 py-3">
      <button className="px-4 py-1 transition hover:bg-gray-700 hover:text-white rounded-full">
        Home
      </button>
      <button className="px-4 py-1 transition hover:bg-gray-700 hover:text-white rounded-full">
        Skills
      </button>
      <button className="px-4 py-1 transition hover:bg-gray-700 hover:text-white rounded-full">
        Contact
      </button>
    </div>
  </div>
</div>


    )
}

export default Header