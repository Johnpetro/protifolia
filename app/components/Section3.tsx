import React from 'react'
import Image from "next/image";
import { link } from 'fs';
import Link from 'next/link';

function Section1() {
  return (
    <div className="relative mt-[1200px] md:mt-[990px] h-[100vh] md:h-[80vh]  bg-cover bg-center barlow-condensed-black-italic" >
      {/* <div className="absolute inset-0 bg-gradient-to-b from-black to-black/20 "></div> */}
      {/* car 3 */}
      {/* Content */}
      <div className="mx-auto  px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white justify-items-center">
         
          <div className="w-full md:max-w-screen bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="https://itcoeict.dit.ac.tz/">
            <Image
              src="/images/itcoict.png"
              alt="Profile 1"
              width={320}
              height={320}
              className="w-full sm:w-40 md:w-full h-auto object-contain"
            />
          </a>
            <div className="px-5 pb-5">
              <a href="#">
                <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">To provide quality training, research, consultancy and services in Information and Communication Technologies for sustainable development.</h5>
              </a>
              <div className="flex items-center mt-2.5 mb-5">
               
              </div>
            
            </div>
          </div>


{/* card 2 */}
          <div className="w-full md:max-w-screen bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="https://itcoeict.dit.ac.tz/">
            <Image
              src="/images/itcoict.png"
              alt="Profile 1"
              width={320}
              height={320}
              className="w-full sm:w-40 md:w-full h-auto object-contain"
            />
          </a>
            <div className="px-5 pb-5">
              <a href="#">
                <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">To provide quality training, research, consultancy and services in Information and Communication Technologies for sustainable development.</h5>
              </a>
              <div className="flex items-center mt-2.5 mb-5">
                
              </div>
              
            </div>
          </div>
    {/* card 1  */}

          {/* <div className="w-full md:max-w-screen bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="https://itcoeict.dit.ac.tz/">
            <Image
              src="/images/itcoict.png"
              alt="Profile 1"
              width={320}
              height={320}
              className="w-full sm:w-40 md:w-full h-auto object-contain"
            />
          </a>
            <div className="px-5 pb-5">
              <a href="#">
                <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">Camming Soon</h5>
              </a>
              
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">$599</span>
              </div>
            </div>
          </div>
       */}










        </div>
      </div>
      
    </div>
  )
}

export default Section1
