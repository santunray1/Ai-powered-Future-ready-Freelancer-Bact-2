/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  Menu, X, CheckCircle2, Video, Palette, Megaphone,
  Smartphone, Headset, Clock, BookOpen, ArrowRight,
  MonitorPlay, MessageCircle, Phone, Facebook
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-[#FFD700] selection:text-black">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-black/90 backdrop-blur-sm border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="text-[#FFD700] font-bold text-xl tracking-wider">Freelancer Batch</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="font-medium hover:text-[#FFD700] transition-colors">Home</button>
              <button onClick={() => scrollToSection('course')} className="font-medium hover:text-[#FFD700] transition-colors">Course</button>
              <button onClick={() => scrollToSection('about')} className="font-medium hover:text-[#FFD700] transition-colors">About</button>
              <button onClick={() => scrollToSection('contact')} className="font-medium hover:text-[#FFD700] transition-colors">Contact</button>
              <button onClick={() => scrollToSection('pricing')} className="bg-[#FFD700] text-black px-5 py-2 rounded-lg font-bold hover:bg-yellow-400 hover:scale-105 transition-all">Join Now</button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-zinc-900 border-b border-zinc-800">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-3 hover:bg-zinc-800 hover:text-[#FFD700] rounded-md font-medium">Home</button>
              <button onClick={() => scrollToSection('course')} className="block w-full text-left px-3 py-3 hover:bg-zinc-800 hover:text-[#FFD700] rounded-md font-medium">Course</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-3 hover:bg-zinc-800 hover:text-[#FFD700] rounded-md font-medium">About</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-3 hover:bg-zinc-800 hover:text-[#FFD700] rounded-md font-medium">Contact</button>
              <button onClick={() => scrollToSection('pricing')} className="block w-full text-center px-3 py-3 bg-[#FFD700] text-black rounded-lg font-bold">Join Now</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 relative">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[80%] max-w-2xl h-64 bg-[#FFD700]/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-zinc-900/80 text-[#FFD700] px-5 py-2 rounded-full text-sm font-semibold mb-8 border border-[#FFD700]/20"
          >
            🚀 AI Powered Future Ready Freelancer Batch – 2
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight"
          >
            SSC শেষে ঘরে বসে <br className="hidden md:block" />
            <span className="text-[#FFD700]">Online Income</span> শুরু করুন 💰
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-medium"
          >
            Learn Graphic Design, Digital Marketing & Video Editing in 3–4 months. No prior experience required!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center gap-4"
          >
            <button onClick={() => scrollToSection('pricing')} className="bg-[#FFD700] text-black text-xl font-bold px-10 py-5 rounded-full hover:bg-yellow-400 hover:scale-[1.03] transition-all shadow-[0_0_25px_rgba(255,215,0,0.3)] w-full sm:w-auto flex items-center justify-center gap-3">
              Join Free Demo Class <ArrowRight size={24} />
            </button>
            <p className="text-red-400 font-bold bg-red-500/10 px-4 py-2 rounded-full mt-2 flex items-center gap-2">
              <span className="animate-pulse">⚠️</span> Limited Seats – Batch Closing Soon!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Course Details Section */}
      <section id="course" className="py-24 bg-zinc-900/50 px-4 border-y border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What You Will <span className="text-[#FFD700]">Learn</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Master the most demanded skills in today's digital market.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Cards */}
            <div className="bg-black border border-zinc-800 p-8 rounded-3xl hover:border-[#FFD700]/50 transition-colors group">
              <div className="bg-zinc-900 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FFD700]/10 transition-colors">
                <Palette className="text-[#FFD700]" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Graphic Design</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">Master modern design using Canva & AI tools. Create stunning visuals for clients worldwide.</p>
              <ul className="space-y-3 text-gray-300 font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> Canva Pro Magic</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> AI Design Tools</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> Social Media & Thumbnails</li>
              </ul>
            </div>

            <div className="bg-black border border-zinc-800 p-8 rounded-3xl hover:border-[#FFD700]/50 transition-colors group">
              <div className="bg-zinc-900 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FFD700]/10 transition-colors">
                <Megaphone className="text-[#FFD700]" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Digital Marketing</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">Learn to run profitable, high-converting ad campaigns on Facebook & YouTube.</p>
              <ul className="space-y-3 text-gray-300 font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> Facebook & IG Ads</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> YouTube Marketing</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> Lead Generation Strategies</li>
              </ul>
            </div>

            <div className="bg-black border border-zinc-800 p-8 rounded-3xl hover:border-[#FFD700]/50 transition-colors group">
              <div className="bg-zinc-900 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FFD700]/10 transition-colors">
                <Video className="text-[#FFD700]" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Video Editing</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">Edit highly engaging videos for content creators and brands using accessible tools.</p>
              <ul className="space-y-3 text-gray-300 font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> CapCut Mastery</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> Canva Animations</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> Filmora Basics</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3 bg-zinc-900 px-6 sm:px-8 py-4 rounded-full border border-zinc-800">
              <Clock className="text-[#FFD700]" size={24} />
              <span className="font-bold text-lg">3–4 Months Duration</span>
            </div>
            <div className="flex items-center gap-3 bg-zinc-900 px-6 sm:px-8 py-4 rounded-full border border-zinc-800">
              <CheckCircle2 className="text-[#FFD700]" size={24} />
              <span className="font-bold text-lg">100% Beginner Friendly</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Bonuses Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FFD700]/5 blur-[150px] rounded-full pointer-events-none"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

            {/* Benefits */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-10 flex items-center gap-4">
                <span className="bg-[#FFD700] text-black w-12 h-12 rounded-full flex items-center justify-center text-2xl">✨</span>
                Why Join Us?
              </h2>
              <div className="space-y-6">
                <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 flex gap-5 items-start hover:bg-zinc-900 transition-colors">
                  <div className="bg-black p-3 rounded-xl border border-zinc-800 shrink-0">
                    <BookOpen className="text-[#FFD700]" size={24} />
                  </div>
                  <div className="mt-1">
                    <h4 className="font-bold text-xl mb-2">Start from Zero</h4>
                    <p className="text-gray-400 leading-relaxed">No prior skills needed. We teach you from the absolute basics, assuming you know nothing.</p>
                  </div>
                </div>
                <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 flex gap-5 items-start hover:bg-zinc-900 transition-colors">
                  <div className="bg-black p-3 rounded-xl border border-zinc-800 shrink-0">
                    <Smartphone className="text-[#FFD700]" size={24} />
                  </div>
                  <div className="mt-1">
                    <h4 className="font-bold text-xl mb-2">Mobile-Friendly Learning</h4>
                    <p className="text-gray-400 leading-relaxed">Watch classes, review lessons, and practice some core skills directly from your smartphone.</p>
                  </div>
                </div>
                <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 flex gap-5 items-start hover:bg-zinc-900 transition-colors">
                  <div className="bg-black p-3 rounded-xl border border-zinc-800 shrink-0">
                    <MonitorPlay className="text-[#FFD700]" size={24} />
                  </div>
                  <div className="mt-1">
                    <h4 className="font-bold text-xl mb-2">Freelancing Income Roadmap</h4>
                    <p className="text-gray-400 leading-relaxed">Get a clear, proven step-by-step guideline on how to set up profiles and land your first client.</p>
                  </div>
                </div>
                <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 flex gap-5 items-start hover:bg-zinc-900 transition-colors">
                  <div className="bg-black p-3 rounded-xl border border-zinc-800 shrink-0">
                    <Headset className="text-[#FFD700]" size={24} />
                  </div>
                  <div className="mt-1">
                    <h4 className="font-bold text-xl mb-2">Live Support & Community</h4>
                    <p className="text-gray-400 leading-relaxed">Got stuck? Our live support and private student community is always there to help you out.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bonuses */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-10 flex items-center gap-4">
                <span className="bg-[#FFD700] text-black w-12 h-12 rounded-full flex items-center justify-center text-2xl">🎁</span>
                Free Bonuses
              </h2>
              <div className="bg-gradient-to-br from-[#FFD700]/10 to-transparent border border-[#FFD700]/20 rounded-3xl p-8 lg:p-10 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD700]/10 blur-3xl rounded-full"></div>
                <p className="text-gray-300 mb-8 text-lg leading-relaxed relative z-10">Enroll today and get these essential career skills for absolutely free to boost your earning potential.</p>
                <ul className="space-y-4 relative z-10">
                  <li className="flex items-center gap-5 bg-black p-5 rounded-2xl border border-zinc-800/80 shadow-lg">
                    <div className="bg-zinc-900 p-3 rounded-xl"><MonitorPlay className="text-[#FFD700]" size={24} /></div>
                    <span className="font-bold text-lg md:text-xl">MS Word, Excel, PowerPoint</span>
                  </li>
                  <li className="flex items-center gap-5 bg-black p-5 rounded-2xl border border-zinc-800/80 shadow-lg">
                    <div className="bg-zinc-900 p-3 rounded-xl"><Clock className="text-[#FFD700]" size={24} /></div>
                    <span className="font-bold text-lg md:text-xl">Typing Skill Development</span>
                  </li>
                  <li className="flex items-center gap-5 bg-black p-5 rounded-2xl border border-zinc-800/80 shadow-lg border-b-2 border-b-[#FFD700]/50">
                    <div className="bg-zinc-900 p-3 rounded-xl"><Smartphone className="text-[#FFD700]" size={24} /></div>
                    <span className="font-bold text-lg md:text-xl">Fiverr Income Strategy Masterclass</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* "Which Skill Should You Learn?" Section */}
      <section className="py-24 bg-zinc-950 px-4 border-y border-zinc-900 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Which Skill <span className="text-[#FFD700]">Should You Learn?</span> 🤔</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Confused about what to start with? Let's break it down in simple words for absolute beginners.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-16">
            {/* Web Dev */}
            <div className="bg-black p-8 rounded-3xl border border-zinc-800 relative shadow-lg">
              <div className="absolute top-0 right-0 bg-red-500/10 text-red-400 border border-red-500/20 px-4 py-2 rounded-bl-2xl rounded-tr-3xl text-sm font-bold">Not for Beginners</div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white"><MonitorPlay size={24} /> 1. Web Development</h3>
              <ul className="space-y-4 text-gray-400 bg-zinc-900/50 p-6 rounded-2xl">
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-zinc-600 shrink-0" /> <span>High demand in the market</span></li>
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-zinc-600 shrink-0" /> <span>Requires good English + fast typing speed + strong logic</span></li>
                <li className="pt-2 border-t border-zinc-800 text-red-300 font-medium">Verdict: Not recommended if you are an absolute beginner starting from scratch.</li>
              </ul>
            </div>

            {/* Video Editing */}
            <div className="bg-black p-8 rounded-3xl border border-zinc-800 relative shadow-lg">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white"><Video size={24} /> 2. Video Editing</h3>
              <ul className="space-y-4 text-gray-400 bg-zinc-900/50 p-6 rounded-2xl">
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-zinc-600 shrink-0" /> <span>Very high demand for YouTube, Reels, TikTok</span></li>
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-zinc-600 shrink-0" /> <span>Professional tools require a high-end expensive PC</span></li>
                <li className="pt-2 border-t border-zinc-800 text-[#FFD700] font-medium">Alternative: We teach CapCut, Canva, Filmora which run easily on lower-end setups.</li>
              </ul>
            </div>

            {/* Graphic Design */}
            <div className="bg-black p-8 rounded-3xl border border-[#FFD700]/30 relative shadow-lg shadow-[#FFD700]/5">
              <div className="absolute top-0 right-0 bg-[#FFD700] text-black px-4 py-2 rounded-bl-2xl rounded-tr-3xl text-sm font-bold">Highly Recommended</div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-[#FFD700]"><Palette size={24} /> 3. Graphic Design</h3>
              <ul className="space-y-4 text-gray-300 bg-zinc-900/50 p-6 rounded-2xl">
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> <span>Extremely easy to learn for true beginners</span></li>
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> <span>AI-powered design processes make it significantly faster</span></li>
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> <span>Perfect for YouTube Thumbnails & Social Media Post Design</span></li>
              </ul>
            </div>

            {/* Digital Marketing */}
            <div className="bg-black p-8 rounded-3xl border border-[#FFD700]/30 relative shadow-lg shadow-[#FFD700]/5">
              <div className="absolute top-0 right-0 bg-[#FFD700] text-black px-4 py-2 rounded-bl-2xl rounded-tr-3xl text-sm font-bold">Highly Recommended</div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-[#FFD700]"><Megaphone size={24} /> 4. Digital Marketing</h3>
              <ul className="space-y-4 text-gray-300 bg-zinc-900/50 p-6 rounded-2xl">
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> <span>Every local and global business is going online right now</span></li>
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> <span>Huge, recurring income opportunity running Ads for clients</span></li>
                <li className="flex gap-3"><CheckCircle2 size={20} className="text-[#FFD700] shrink-0" /> <span>No coding, programming, or heavy technical skills required!</span></li>
              </ul>
            </div>
          </div>

          <motion.div
            whileInView={{ scale: [0.95, 1] }}
            viewport={{ once: true }}
            className="bg-zinc-900 p-8 md:p-12 rounded-[2rem] border-2 border-[#FFD700]/20 text-center shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent"></div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Conclusion Note 📝</h3>
            <p className="text-2xl md:text-3xl text-[#FFD700] font-black tracking-tight mb-6 mt-4">Graphics Design + Digital Marketing is<br className="hidden md:block" /> BEST for beginners!</p>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">That's why our course focuses heavily on these two core, easy-to-learn skills to get you earning faster without getting stuck on complex coding.</p>
          </motion.div>
        </div>
      </section>

      {/* Instructor Section */}
      <section id="about" className="py-24 px-4 bg-black">
        <div className="max-w-5xl mx-auto bg-zinc-900 rounded-[2rem] border border-zinc-800 overflow-hidden flex flex-col md:flex-row shadow-2xl relative">
          <div className="absolute right-0 bottom-0 w-64 h-64 bg-[#FFD700]/10 blur-3xl"></div>

          <div className="md:w-2/5 bg-zinc-950 p-10 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-zinc-800">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-[#FFD700] rounded-full blur-lg opacity-20"></div>
              <div className="w-40 h-40 rounded-full bg-zinc-800 border-4 border-[#FFD700] relative overflow-hidden z-10">
                {/* Simulated Instructor Photo */}
                <div className="w-full h-full bg-zinc-800 flex items-center justify-center pt-8">
                  <div className="w-24 h-24 bg-zinc-700 rounded-full mb-4"></div>
                </div>
              </div>
            </div>
            <h3 className="text-3xl font-black text-white tracking-tight">Santun Ray</h3>
            <p className="text-[#FFD700] font-bold text-sm tracking-widest uppercase mt-2">Lead Instructor</p>
          </div>

          <div className="md:w-3/5 p-10 md:p-14 flex flex-col justify-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet Your Mentor 👋</h2>
            <p className="text-gray-300 mb-6 leading-relaxed text-lg">
              Hello! I am a professional Freelancer specializing in <strong className="text-white">Digital Marketing & Graphic Design</strong>.
            </p>
            <p className="text-gray-400 leading-relaxed mb-10">
              My mission is to help Bangladeshi students, especially beginners who just finished their SSC/HSC, to build a strong foundation and start earning online from scratch. I know exactly where beginners struggle, and I've designed this structured course to overcome those exact hurdles.
            </p>
            <div className="flex gap-8 md:gap-12">
              <div className="flex flex-col">
                <span className="text-4xl font-black text-[#FFD700] block mb-1">500+</span>
                <span className="text-sm text-gray-500 font-bold uppercase tracking-wider">Students Taught</span>
              </div>
              <div className="w-px bg-zinc-800"></div>
              <div className="flex flex-col">
                <span className="text-4xl font-black text-[#FFD700] block mb-1">3+</span>
                <span className="text-sm text-gray-500 font-bold uppercase tracking-wider">Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative px-4 border-y border-zinc-800 bg-zinc-950">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent opacity-30"></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Ready to Start Your Journey?</h2>
          <p className="text-gray-400 mb-12 text-xl">Secure your seat in Batch-2 before we close admissions.</p>

          <div className="bg-black border border-[#FFD700]/50 rounded-[2rem] p-8 md:p-14 relative shadow-[0_0_50px_rgba(255,215,0,0.05)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFD700] text-black px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
              <Clock size={16} /> Early Bird Closing Soon
            </div>

            <div className="mb-10 mt-4">
              <p className="text-gray-400 uppercase tracking-[0.2em] text-sm font-bold mb-4">Total Course Fee</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-6xl md:text-8xl font-black text-white tracking-tighter">10,000</span>
                <span className="text-2xl md:text-3xl text-[#FFD700] font-bold mt-4">BDT</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 rounded-2xl p-6 md:p-8 mb-10 text-left relative overflow-hidden">
              <div className="absolute left-0 top-0 w-1 h-full bg-[#FFD700]"></div>
              <h4 className="font-bold text-[#FFD700] text-xl mb-3 flex items-center gap-2">
                <CheckCircle2 size={24} /> Special Booking Offer
              </h4>
              <p className="text-gray-300 text-lg leading-relaxed">
                Pay only <strong className="text-white text-xl">5,000 BDT</strong> as an advance payment to confirm your seat immediately. The rest can be conveniently paid later during the course!
              </p>
            </div>

            <button className="w-full bg-[#FFD700] text-black text-2xl font-black py-5 rounded-2xl hover:bg-yellow-400 hover:scale-[1.02] transition-all flex justify-center items-center gap-3 shadow-[0_10px_40px_rgba(255,215,0,0.2)]">
              Enroll Now 🚀
            </button>
            <p className="text-sm text-gray-500 font-medium mt-6 flex justify-center items-center gap-2">
              Safe & secure direct checkout.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section & Footer */}
      <footer id="contact" className="pt-24 pb-12 bg-black px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Have Questions? <br /> <span className="text-[#FFD700]">Reach out to us!</span></h2>
              <p className="text-gray-400 mb-10 text-lg leading-relaxed">If you're still confused whether this course is right for you, drop a message on WhatsApp or call us directly. We are happy to guide you.</p>

              <div className="space-y-4">
                <a href="#" className="flex items-center gap-5 bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl hover:border-[#FFD700]/50 hover:bg-zinc-900 transition-all w-full sm:w-96 group">
                  <div className="bg-green-500/10 p-4 rounded-xl group-hover:bg-green-500/20 transition-colors">
                    <MessageCircle className="text-green-500" size={28} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-medium mb-1">Message on WhatsApp</p>
                    <p className="font-bold text-xl tracking-wide">+880 1XXX-XXXXXX</p>
                  </div>
                </a>

                <a href="#" className="flex items-center gap-5 bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl hover:border-[#FFD700]/50 hover:bg-zinc-900 transition-all w-full sm:w-96 group">
                  <div className="bg-blue-500/10 p-4 rounded-xl group-hover:bg-blue-500/20 transition-colors">
                    <Phone className="text-blue-500" size={28} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-medium mb-1">Call Us Directly</p>
                    <p className="font-bold text-xl tracking-wide">+880 1XXX-XXXXXX</p>
                  </div>
                </a>

                <a href="#" className="flex items-center gap-5 bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl hover:border-[#FFD700]/50 hover:bg-zinc-900 transition-all w-full sm:w-96 group">
                  <div className="bg-indigo-500/10 p-4 rounded-xl group-hover:bg-indigo-500/20 transition-colors">
                    <Facebook className="text-indigo-500" size={28} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-medium mb-1">Follow our Facebook Page</p>
                    <p className="font-bold text-xl">Freelancer Batch</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 rounded-[2rem]">
              <h3 className="text-3xl font-bold mb-2">Request a Callback</h3>
              <p className="text-gray-400 mb-8">Leave your details and we will call you back.</p>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">Your Name</label>
                  <input type="text" placeholder="e.g. Rahim Uddin" className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#FFD700] transition-colors placeholder:text-zinc-600 text-lg" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">Phone Number</label>
                  <input type="tel" placeholder="017XX-XXXXXX" className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#FFD700] transition-colors placeholder:text-zinc-600 text-lg" />
                </div>
                <button className="w-full bg-white text-black text-xl font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors mt-4">
                  Submit Request
                </button>
              </form>
            </div>

          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-800 text-sm text-gray-500 font-medium">
            <p>© {new Date().getFullYear()} AI Powered Future Ready Freelancer Batch. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
