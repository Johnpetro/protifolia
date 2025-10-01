import React from 'react'
import Image from "next/image";

function Section1() {
  return (
    <div className="relative mt-[1200px] md:mt-[990px] h-[100vh] md:h-[100vh] bg-[url('/images/section2.png')] bg-cover bg-center barlow-condensed-black-italic" >
      <div className="absolute inset-0 bg-gradient-to-b from-black to-black/20 "></div>

      {/* Content */}
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-white justify-items-center">

          {/* Card 1 */}
          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-full  flex items-center justify-center mb-2">
              <Image
                src="/images/py.svg"
                alt="Profile 1"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>

            <div className="text-center">
              <h3 className="text-lg font-semibold">Python</h3>
              <p className="text-sm text-gray-400">70%</p>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '70%' }}></div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-full flex items-center justify-center mb-2">
              <Image
                src="/images/nextjs.webp"
                alt="Profile 2"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>
             <div className="text-center">
              <h3 className="text-lg font-semibold">Next.js</h3>
              <p className="text-sm text-gray-400">70%</p>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-full  flex items-center justify-center mb-2">
              <Image
                src="/images/nodejs-icon-logo-svgrepo-com.svg"
                alt="Profile 3"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>
             <div className="text-center">
              <h3 className="text-lg font-semibold">Nodejs</h3>
              <p className="text-sm text-gray-400">90%</p>
            </div>
              
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '90%' }}></div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-full  flex items-center justify-center mb-2">
              <Image
                src="/images/laravel-svgrepo-com.svg"
                alt="Profile 4"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>
             <div className="text-center">
              <h3 className="text-lg font-semibold">Laravel</h3>
              <p className="text-sm text-gray-400">55%</p>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '55%' }}></div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-fullflex items-center justify-center mb-2">
              <Image
                src="/images/tailwindcss.webp"
                alt="Profile 5"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>
             <div className="text-center">
              <h3 className="text-lg font-semibold">Tailwindcss</h3>
              <p className="text-sm text-gray-400">80%</p>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
            </div>
          </div>

          {/* Card 6 */}
          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-full flex items-center justify-center mb-2">
              <Image
                src="/images/php2-svgrepo-com.svg"
                alt="Profile 6"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>
             <div className="text-center">
              <h3 className="text-lg font-semibold">PHP</h3>
              <p className="text-sm text-gray-400">100%</p>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>

          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-full flex items-center justify-center mb-2">
              <Image
                src="/images/bootstrap-svgrepo-com.svg"
                alt="Profile 6"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>
             <div className="text-center">
              <h3 className="text-lg font-semibold">Bootstrap</h3>
              <p className="text-sm text-gray-400">105%</p>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '185%' }}></div>
            </div>
          </div>

          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-fullflex items-center justify-center mb-2">
              <Image
                src="/images/linux-svgrepo-com.svg"
                alt="Profile 6"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>
             <div className="text-center">
              <h3 className="text-lg font-semibold">Linux</h3>
              <p className="text-sm text-gray-400">95%</p>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '95%' }}></div>
            </div>
          </div>

          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-full  flex items-center justify-center mb-2">
              <Image
                src="/images/flutter.svg"
                alt="Profile 6"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>
             <div className="text-center">
              <h3 className="text-lg font-semibold">Flutter</h3>
              <p className="text-sm text-gray-400">0%</p>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '0%' }}></div>
            </div>
          </div>

          <div className="w-[160px] sm:w-[180px] md:w-[220px] h-[160px] sm:h-[180px] md:h-[220px] p-2 sm:p-3 md:p-4 rounded-lg bg-white/10 border border-white/20 shadow-lg backdrop-blur-md flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-x-110 hover:scale-y-105">
            <div className="relative w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-full flex items-center justify-center mb-2">
              <Image
                src="/images/docker-svgrepo-com.svg"
                alt="Profile 6"
                width={220}
                height={220}
                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-contain rounded-full"
              />
            </div>
             <div className="text-center">
              <h3 className="text-lg font-semibold">Docker</h3>
              <p className="text-sm text-gray-400">70%</p>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '70%' }}></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Section1
