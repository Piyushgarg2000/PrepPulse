import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BsRobot,
  BsMic,
  BsClock,
  BsBarChart,
  BsFileEarmarkText
} from "react-icons/bs"
import { HiSparkles } from "react-icons/hi"
import AuthModel from '../components/AuthModel'
import hrImg from "../assets/HR.png"
import techImg from "../assets/tech.png"
import confidenceImg from "../assets/confi.png"
import creditImg from "../assets/credit.png"
import evalImg from "../assets/ai-ans.png"
import resumeImg from "../assets/resume.png"
import pdfImg from "../assets/pdf.png"
import analyticsImg from "../assets/history.png"
import { useTransitionNavigate } from '../services/transitionProvider'

function Home() {
  const [showAuth, setShowAuth] = React.useState(false)
  const navigate = useNavigate()
  const { userData } = useSelector((state) => state.user)

  const navigateWithTransition = useTransitionNavigate()

  return (
    
    <div className='min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 px-6 py-12 sm:py-16'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex justify-center mb-6'>
            <div className='rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 flex items-center gap-2 backdrop-blur-xl shadow-lg shadow-black/10'>
              <HiSparkles size={16} className='text-cyan-300' />
              PrepPulse AI interview studio
            </div>
          </div>

          <div className='text-center mb-20 sm:mb-24'>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='text-4xl md:text-6xl font-semibold leading-tight max-w-4xl mx-auto text-white'
            >
              Practice interviews with
              <span className='relative inline-block'>
                <span className='bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500 text-slate-950 px-5 py-1 rounded-full shadow-lg shadow-cyan-500/20'>
                  PrepPulse Coach
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className='text-slate-300 mt-6 max-w-2xl mx-auto text-lg'
            >
              Role-based mock interview with smart follow-ups, adaptive difficulty and real-time performance evaluation.
            </motion.p>
            <div className='flex flex-wrap justify-center gap-4 mt-18'>
              
              <motion.button
                onClick={() => {
                  if (!userData) {
                    setShowAuth(true)
                    return
                  }
                  navigateWithTransition('/interview')
                }}
                whileHover={{ opacity: 0.9, scale: 1.03 }}
                whileTap={{ opacity: 1, scale: 0.98 }}
                className='bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 text-white px-18 py-3 rounded-full hover:opacity-90 transition shadow-lg shadow-cyan-500/20'
              >
                start Interview
              </motion.button>
             

              <motion.button
                onClick={() => {
                  if (!userData) {
                    setShowAuth(true)
                    return
                  }
                  navigateWithTransition('/history')
                }}
                whileHover={{ opacity: 0.9, scale: 1.03 }}
                whileTap={{ opacity: 1, scale: 0.98 }}
                className='border border-white/15 bg-white/5 px-10 py-3 rounded-full text-slate-100 hover:bg-white/10 transition backdrop-blur-xl'
              >
                View History
              </motion.button>
            </div>

            <div className='mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-400'>
              <span className='rounded-full border border-white/10 bg-white/5 px-4 py-2'>Role-based interviews</span>
              <span className='rounded-full border border-white/10 bg-white/5 px-4 py-2'>Voice-driven practice</span>
              <span className='rounded-full border border-white/10 bg-white/5 px-4 py-2'>AI scoring & feedback</span>
              <span className='rounded-full border border-white/10 bg-white/5 px-4 py-2'>Progress history</span>
            </div>
          </div>

          <div className='mb-24 rounded-[32px] border border-white/10 bg-slate-950/65 p-6 sm:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl'>
            <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
              {[
                { label: 'AI questions', value: '5 per session' },
                { label: 'Scoring', value: 'Live feedback' },
                { label: 'Reports', value: 'PDF export' },
                { label: 'History', value: 'Always saved' },
              ].map((item) => (
                <div key={item.label} className='rounded-2xl border border-white/10 bg-white/5 p-4 text-left'>
                  <p className='text-xs uppercase tracking-[0.25em] text-slate-500'>{item.label}</p>
                  <p className='mt-2 text-sm font-semibold text-white'>{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className='mb-24 grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
            {[
              { value: '100+', label: 'Interview sessions ready', image: creditImg },
              { value: 'AI', label: 'Question generation and scoring', image: evalImg },
              { value: 'PDF', label: 'Professional report download', image: pdfImg },
              { value: 'History', label: 'Past attempts and trends', image: analyticsImg },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className='rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl'
              >
                <img src={item.image} alt={item.label} className='mb-4 h-28 w-full rounded-2xl object-cover' />
                <p className='text-3xl font-bold text-white'>{item.value}</p>
                <p className='mt-2 text-sm text-slate-400'>{item.label}</p>
              </motion.div>
            ))}
          </div>

          <div className='flex flex-col md:flex-row justify-center items-center gap-10 mb-28'>
            {
              [
                {
                  icon: <BsRobot size={24} />,
                  step: "STEP 1",
                  title: "Role & Experience Selection",
                  desc: "AI adjust difficulty based on selected job role."
                },
                {
                  icon: <BsMic size={24} />,
                  step: "STEP 2",
                  title: "Smart Voice Interview",
                  desc: "Natural conversation with AI interviewer, simulating real interview environment."
                },
                {
                  icon: <BsClock size={24} />,
                  step: "STEP 3",
                  title: "Timer Based Simulator",
                  desc: "Real interview pressure with time tracking and response time analysis."
                }
              ].map((item, index) => (
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 + index * 0.2 }}
                  whileHover={{ rotate: 0, scale: 1.2 }}
                  key={index}
                  className={`
                    relative rounded-3xl border border-white/10 bg-slate-950/70 backdrop-blur-xl p-10 w-80 max-w-[90%] shadow-[0_20px_80px_rgba(0,0,0,0.25)] hover:shadow-[0_24px_100px_rgba(34,197,94,0.12)]
                    transition-all duration-300
                    ${index === 0 ? "rotate-[-4deg]" : ""}
                    ${index === 1 ? "rotate-[3deg] md:-mt-6 shadow-xl" : ""}
                    ${index === 2 ? "rotate-[-3deg]" : ""}
                    `}
                >
                  <div className='absolute -top-8 left-1/2 -translate-x-1/2 bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 text-slate-950 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/20'>
                    {item.icon}
                  </div>
                  <div className='pt-10 text-center'>
                    <div className='text-xs text-cyan-300 font-semibold mb-2 tracking-[0.25em]'>{item.step}</div>
                    <h3 className='font-semibold mb-3 text-lg text-white'>{item.title}</h3>
                    <p className='text-sm text-slate-400 leading-relaxed'>{item.desc}</p>
                  </div>
                </motion.div>
              ))
            }
          </div>

          <div className='mb-32'>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='text-4xl font-semibold text-center mb-16 text-white'
            >
              Advanced AI <span className='text-cyan-300'>Capabilities</span>
            </motion.h2>

            <div className='grid md:grid-cols-2 gap-10'>
              {
                [
                  {
                    image: evalImg,
                    icon: <BsBarChart size={20} />,
                    title: "Real-time Performance Evaluation",
                    desc: "Scores communication, technical accuracy and confidence."
                  },
                  {
                    image: resumeImg,
                    icon: <BsFileEarmarkText size={20} />,
                    title: "Resume Based Interview",
                    desc: "Projects-Specific Q&A based on your resume content."
                  },
                  {
                    image: pdfImg,
                    icon: <BsFileEarmarkText size={20} />,
                    title: "Downloadable PDF Report",
                    desc: "Detailed Strengths, weaknesses and improvement suggestions after each interview."
                  },
                  {
                    image: analyticsImg,
                    icon: <BsBarChart size={20} />,
                    title: "Progress Tracking & Analytics",
                    desc: "Track improvement over time with detailed analytics dashboard."
                  }
                ].map((item, index) => (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    key={index}
                    className='rounded-3xl border border-white/10 bg-slate-950/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.22)] hover:shadow-[0_24px_100px_rgba(56,189,248,0.12)] transition-all backdrop-blur-xl'
                  >
                    <div className='flex flex-col md:flex-row items-center gap-8'>
                      <div className='w-full md:w-1/2 flex justify-center'>
                        <img
                          src={item.image}
                          alt={item.title}
                          className='w-full h-auto object-contain max-h-64'
                        />
                      </div>
                      <div className='w-full md:w-1/2'>
                        <div className='bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500 w-12 h-1 rounded-xl flex items-center justify-center mb-6'>
                          {item.icon}
                        </div>
                        <h3 className='font-semibold mb-3 text-xl text-white'>{item.title}</h3>
                        <p className='text-slate-400 text-sm leading-relaxed'>{item.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))
              }
            </div>
          </div>

          <div className='mb-32'>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='text-4xl font-semibold text-center mb-16 text-white'
            >
              Multiple interview <span className='text-violet-300'>Modes</span>
            </motion.h2>

            <div className='grid gap-6 md:grid-cols-3'>
              {[
                {
                  title: 'HR Mode',
                  desc: 'Polished behavioral questions with confidence and communication focus.',
                  image: hrImg,
                },
                {
                  title: 'Technical Mode',
                  desc: 'Practical problem solving and domain-specific evaluation.',
                  image: techImg,
                },
                {
                  title: 'Confidence Mode',
                  desc: 'Track improvement across every interview with structured feedback.',
                  image: confidenceImg,
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className='rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl'
                >
                  <img src={item.image} alt={item.title} className='mb-4 h-44 w-full rounded-2xl object-cover' />
                  <h3 className='text-xl font-semibold text-white'>{item.title}</h3>
                  <p className='mt-2 text-sm text-slate-400'>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className='mb-16 rounded-[32px] border border-white/10 bg-gradient-to-r from-emerald-500/15 via-cyan-500/10 to-violet-500/15 p-8 sm:p-10 text-center shadow-[0_20px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl'>
            <p className='text-xs uppercase tracking-[0.35em] text-cyan-300'>Built like a product website</p>
            <h3 className='mt-4 text-3xl sm:text-4xl font-semibold text-white'>
              Clean layout. Strong hierarchy. Clear action flow.
            </h3>
            <p className='mt-3 max-w-2xl mx-auto text-slate-400'>
              The homepage now behaves like a company landing page: header, hero, trust cards, capabilities, and a strong closing footer.
            </p>
          </div>
        </div>
      </div>

      <Footer />
      {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}
    </div>
     
  )
}

export default Home