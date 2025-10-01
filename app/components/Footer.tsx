"use client"
import React from 'react'

function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white p-6 md:p-8 text-center z-50 shadow-lg border-t border-gray-700">
      {/* Main message */}
      <p className="text-lg font-semibold tracking-wide animate-pulse">
        🚧 This site is still under construction 🚧
      </p>

      {/* Animated progress bar */}
      <div className="relative w-64 h-2 mt-4 mx-auto bg-gray-700 rounded-full overflow-hidden">
        <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 animate-progress"></div>
      </div>

      {/* Copyright */}
      <p className="mt-3 text-sm text-gray-400 hover:text-gray-200 transition-colors duration-300">
        © 2025 Your Company. All rights reserved.
      </p>

      {/* Extra styling for animation */}
      <style jsx>{`
        @keyframes progress {
          0% {
            left: -100%;
            width: 30%;
          }
          50% {
            left: 25%;
            width: 50%;
          }
          100% {
            left: 100%;
            width: 30%;
          }
        }
        .animate-progress {
          animation: progress 2s infinite linear;
        }
      `}</style>
    </footer>
  )
}

export default Footer

