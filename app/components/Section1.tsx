"use client";
import React from "react";
import { Typewriter } from "react-simple-typewriter";
import Image from "next/image";
function Section1() {
  return (
    <div className="relative mt-10 h-['20vh'] md:h-[80vh] bg-cover bg-center">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-black/20 hidden md:block"></div>
      {/* Content */}
      <div className="relative mx-auto max-w-7xl mt-[100px] md:h-full flex flex-col md:flex-row items-center gap-8 px-4">
  {/* Text Section */}
  <div className="flex-1 flex flex-col justify-center text-white">
    <h1 className="barlow-condensed-black-italic text-3xl md:text-6xl font-extrabold animate-pulse bg-gradient-to-t from-slate-700 to-transparent bg-clip-text text-transparent p-4 rounded-xl">
      <Typewriter
        words={["Hi, I'm John Milambo", "Future DevOps Eng", "Full-Stack Dev"]}
        loop={0}
        cursor
        cursorStyle="."
        typeSpeed={50}
        deleteSpeed={40}
      />
    </h1>

    <p className="mt-6 text-gray-300 text-base md:text-xl p-3 rounded-lg opacity-90 jetbrains-mono-thin">
      I’m a passionate Full-Stack Developer from Tanzania, currently building modern applications with{" "}
      <strong className="barlow-condensed-bold-italic">
        Next.js, Node.js, Django, Prisma, and PostgreSQL
      </strong>
      . My journey combines crafting seamless digital experiences with exploring{" "}
      <strong>DevOps practices</strong> and experimenting with <strong>Arduino projects</strong>, where I enjoy bridging the gap between software and hardware.
    </p>
  </div>

  {/* Image Section */}
  <div className="flex-1 max-w-full md:max-w-lg bg-slate-800 shadow-md rounded-[40px] p-4">
    <Image
      src="/images/profile.png"
      alt="Profile"
      width={600}
      height={600}
      className="w-full h-[300px] md:h-[500px] object-cover rounded-[30px] shadow-md"
    />
  </div>
</div>
</div>
  );
}

export default Section1;
