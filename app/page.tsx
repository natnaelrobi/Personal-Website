"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = savedTheme ? savedTheme === "dark" : true;
    
    setIsDark(prefersDark);
    if (prefersDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newThemeState = !isDark;
    setIsDark(newThemeState);
    if (newThemeState) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleLinkClick = () => setIsMobileMenuOpen(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Awards", href: "#awards" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="relative min-h-screen font-sans selection:bg-teal-500 selection:text-white text-slate-900 dark:text-slate-50 transition-colors duration-500 overflow-x-hidden">
        
      {/* BACKGROUND IMAGE LAYER */}
      <div className="fixed inset-0 -z-30 pointer-events-none">
        <Image 
          src="/mountain-bg.jpg" 
          alt="Mountain Background" 
          fill 
          className="object-cover object-center" 
          priority 
        />
      </div>
      
      {/* GLOBAL SUBTLE BASE TINT OVERLAY */}
      <div className="fixed inset-0 -z-20 bg-[#e0edee]/30 dark:bg-[#0d1b2a]/60 backdrop-blur-[1px] transition-colors duration-500 pointer-events-none"></div>

      {/* ---------------- HEADER ---------------- */}
      <header className="sticky top-0 z-50 bg-white/70 dark:bg-[#0d1b2a]/70 backdrop-blur-md border-b border-teal-900/10 dark:border-teal-100/10 px-6 py-4 md:px-12 flex items-center justify-between transition-colors duration-500">
        <Link className="text-2xl font-black tracking-tight z-50" href="/">
          NATNAEL<span className="text-teal-600 dark:text-teal-400">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-semibold uppercase tracking-wider">
          {navLinks.map((link) => (
            <Link className="text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors" href={link.href} key={link.name}>
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center space-x-4 z-50">
          <button 
            onClick={toggleTheme} 
            suppressHydrationWarning
            className="p-2 rounded-full bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-slate-700 shadow-sm transition-all cursor-pointer" 
            aria-label="Toggle Dark/Light Mode"
          >
            {mounted && isDark ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            )}
          </button>

          <button className="lg:hidden p-2 text-slate-700 dark:text-slate-300" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {isMobileMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`fixed inset-0 bg-[#e0edee]/95 dark:bg-[#0d1b2a]/95 backdrop-blur-xl pt-24 px-6 flex flex-col space-y-6 lg:hidden transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"} z-40`}>
          {navLinks.map((link) => (
            <Link className="text-xl font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400" href={link.href} key={link.name} onClick={handleLinkClick}>
              {link.name}
            </Link>
          ))}
        </div>
      </header>

      {/* ---------------- 1. HOME (Transparent Shape Container revealing Background Photo) ---------------- */}
      <section id="home" className="relative px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto min-h-[calc(100vh-80px)] flex items-center">
        {/* Transparent color shape layered behind the home content to highlight the mountain photo */}
        <div className="absolute inset-4 md:inset-8 -z-10 bg-[#e0edee]/65 dark:bg-[#132235]/65 backdrop-blur-md rounded-[2.5rem] border border-white/40 dark:border-teal-100/10 shadow-2xl transition-colors duration-500"></div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center w-full flex-col-reverse flex md:grid px-4 md:px-8">
          <div className="space-y-6 md:space-y-8 z-10 text-center md:text-left mt-8 md:mt-0">
            <div className="space-y-2 md:space-y-4">
              <h2 className="text-base md:text-lg font-medium text-teal-600 dark:text-teal-400 uppercase tracking-widest">Hello, I&apos;m</h2>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white">
                Natnael Worku
              </h1>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-300">
                Python & ML Developer
              </h3>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
              Specializing in machine learning algorithms, geospatial data modeling, and Next.js web applications. I build clean, intelligent, and impactful software solutions.
            </p>
          </div>
          <div className="flex justify-center relative w-full px-4 sm:px-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] bg-teal-500/25 rounded-full blur-3xl -z-10"></div>
            <div className="relative w-full max-w-[280px] sm:max-w-[380px] aspect-square rounded-full overflow-hidden border-8 border-white/80 dark:border-[#0d1b2a]/80 shadow-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
              <Image alt="Natnael Worku" className="object-cover object-top" fill priority src="/profile.png"/>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 2. ABOUT ---------------- */}
      <section id="about" className="py-16 md:py-24 bg-white/60 dark:bg-[#0d1b2a]/75 backdrop-blur-md border-y border-teal-900/10 dark:border-teal-100/10 transition-colors duration-500">
        <div className="max-w-6xl mx-auto px-6 space-y-10 md:space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">About <span className="text-teal-600 dark:text-teal-400">Me</span></h2>
            <div className="w-16 h-1 bg-teal-600 dark:bg-teal-400 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="col-span-1 bg-white/80 dark:bg-[#132235]/85 backdrop-blur-md rounded-3xl p-8 text-center shadow-sm border border-teal-900/10 dark:border-teal-100/10 flex flex-col justify-center items-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-teal-50 dark:bg-teal-950/50 flex items-center justify-center text-3xl font-black text-teal-600 dark:text-teal-400 mb-6">NR</div>
              <h3 className="text-xl font-bold mb-1">Natnael Worku</h3>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Addis Ababa, Ethiopia</p>
            </div>
            <div className="col-span-2 space-y-6 flex flex-col justify-center bg-white/70 dark:bg-[#132235]/70 backdrop-blur-sm p-8 rounded-3xl border border-teal-900/10 dark:border-teal-100/10">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm md:text-base">
                I am a passionate developer with a strong foundation in Python programming and geospatial data modeling. My background ranges from creating machine learning solutions and managing database systems to leading youth tech initiatives in Ethiopia. 
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 3. EXPERIENCE ---------------- */}
      <section id="experience" className="py-16 md:py-24 max-w-6xl mx-auto px-6 space-y-10 md:space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">My <span className="text-teal-600 dark:text-teal-400">Experience</span></h2>
          <div className="w-16 h-1 bg-teal-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>
        <div className="space-y-6 md:space-y-8">
          {[
            { role: "Python Developer Intern", org: "CodeAlpha", date: "August 2026", desc: "Developed and deployed interactive web applications, including a fully functional Hangman game utilizing Streamlit Cloud." },
            { role: "Project Team Lead", org: "Dire Dawa Flood Detection System", date: "Summer 2025", desc: "Led a team to develop a Python-based early warning monitoring tool to predict and alert users of potential flood risks." }
          ].map((exp, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-4 md:gap-8 bg-white/80 dark:bg-[#132235]/80 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-teal-900/10 dark:border-teal-100/10 shadow-sm">
              <div className="md:w-1/4 shrink-0">
                <span className="inline-block px-3 py-1 bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-bold rounded-full uppercase tracking-wider mb-2">{exp.date}</span>
                <h4 className="text-lg font-bold">{exp.org}</h4>
              </div>
              <div className="md:w-3/4 space-y-2">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{exp.role}</h3>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-300">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- 4. PROJECTS ---------------- */}
      <section id="projects" className="py-16 md:py-24 bg-white/60 dark:bg-[#0d1b2a]/75 backdrop-blur-md border-y border-teal-900/10 dark:border-teal-100/10 transition-colors duration-500">
        <div className="max-w-6xl mx-auto px-6 space-y-10 md:space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">My <span className="text-teal-600 dark:text-teal-400">Projects</span></h2>
            <div className="w-16 h-1 bg-teal-600 dark:bg-teal-400 mx-auto rounded-full"></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              { title: "Dire Dawa Early Warning System", cat: "Python Modeling", desc: "Predictive early warning flood tool designed for climate resilience." },
              { title: "Merkato Hub Ecosystem", cat: "Web Development", desc: "A comprehensive online marketplace planning platform for Ethiopian Commerce." },
              { title: "Open-Meteo Flood Alert", cat: "API & Data", desc: "Automated rainfall tracking script triggering audio alerts based on precipitation." }
            ].map((item, index) => (
              <div key={index} className="group relative rounded-3xl overflow-hidden bg-white/80 dark:bg-[#132235]/80 backdrop-blur-md p-6 md:p-8 border border-teal-900/10 dark:border-teal-100/10 hover:border-teal-500 dark:hover:border-teal-400 transition-all flex flex-col shadow-sm">
                <span className="text-[10px] md:text-xs font-bold text-teal-600 dark:text-teal-400 mb-2 uppercase tracking-wider">{item.cat}</span>
                <h3 className="text-lg md:text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 5. SKILLS ---------------- */}
      <section id="skills" className="py-16 md:py-24 max-w-6xl mx-auto px-6 space-y-10 md:space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">My <span className="text-teal-600 dark:text-teal-400">Skills</span></h2>
          <div className="w-16 h-1 bg-teal-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {[
            { name: "Python", level: "90%" },
            { name: "Machine Learning Concepts", level: "80%" },
            { name: "React & Next.js", level: "75%" },
            { name: "Tailwind CSS", level: "85%" },
          ].map((skill, i) => (
            <div key={i} className="bg-white/80 dark:bg-[#132235]/80 backdrop-blur-md p-5 md:p-6 rounded-2xl border border-teal-900/10 dark:border-teal-100/10 shadow-sm">
              <div className="flex justify-between text-xs md:text-sm font-semibold mb-3">
                <span className="uppercase tracking-wide">{skill.name}</span>
                <span className="text-teal-600 dark:text-teal-400">{skill.level}</span>
              </div>
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-700/60 rounded-full overflow-hidden">
                <div className="h-full bg-teal-600 dark:bg-teal-400 rounded-full" style={{ width: skill.level }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- 6. AWARDS ---------------- */}
      <section id="awards" className="py-16 md:py-24 bg-white/60 dark:bg-[#0d1b2a]/75 backdrop-blur-md border-y border-teal-900/10 dark:border-teal-100/10 transition-colors duration-500">
        <div className="max-w-6xl mx-auto px-6 space-y-10 md:space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">Honors & <span className="text-teal-600 dark:text-teal-400">Awards</span></h2>
            <div className="w-16 h-1 bg-teal-600 dark:bg-teal-400 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Pre-Finalist", org: "International Astronomy and Astrophysics Competition", date: "May 2026" },
              { title: "Semi-Finalist", org: "International Chemistry Competition (IChC)", date: "April 2026" },
              { title: "High Achiever", org: "Ethiopian University Entrance Exam (572/600)", date: "Grade 12" },
            ].map((award, i) => (
              <div key={i} className="p-6 md:p-8 rounded-3xl bg-white/80 dark:bg-[#132235]/80 backdrop-blur-md text-center border border-teal-900/10 dark:border-teal-100/10 hover:border-teal-500 transition-colors shadow-sm">
                <h3 className="text-lg font-bold mb-2">{award.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{award.org}</p>
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">{award.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 7. CONTACT ---------------- */}
      <section id="contact" className="py-16 md:py-24 max-w-6xl mx-auto px-6 space-y-10 md:space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">Contact <span className="text-teal-600 dark:text-teal-400">Me</span></h2>
          <div className="w-16 h-1 bg-teal-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 max-w-4xl mx-auto">
          <div className="space-y-4 md:space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-center md:text-left">Let&apos;s Connect</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed text-center md:text-left">
              I am currently open to new collaborations, tech initiatives, and software development projects. Reach out if you want to build something great together.
            </p>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full bg-white/80 dark:bg-[#132235]/80 backdrop-blur-md border border-teal-900/10 dark:border-teal-100/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-teal-500" />
            <input type="email" placeholder="Email Address" className="w-full bg-white/80 dark:bg-[#132235]/80 backdrop-blur-md border border-teal-900/10 dark:border-teal-100/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-teal-500" />
            <textarea rows={4} placeholder="Your Message" className="w-full bg-white/80 dark:bg-[#132235]/80 backdrop-blur-md border border-teal-900/10 dark:border-teal-100/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-teal-500"></textarea>
            <button type="submit" className="w-full py-3 bg-teal-600 dark:bg-teal-500 text-white font-bold uppercase tracking-wider rounded-xl hover:bg-teal-700 transition-colors shadow-md">
              Send Message
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}