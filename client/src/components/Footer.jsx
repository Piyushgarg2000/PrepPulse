import React from 'react'
import { BsRobot } from 'react-icons/bs'

const Footer = () => {
    return (
        <div className='flex justify-center px-4 pb-10 py-4 pt-10'>
            <div className='w-full max-w-6xl rounded-[28px] border border-white/10 bg-slate-950/70 backdrop-blur-xl py-8 px-3 text-center shadow-[0_20px_80px_rgba(0,0,0,0.25)]'>
                <div className='flex justify-center itemms-center gap-3 mb-3'>
                    <div className='bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 text-slate-950 p-2 rounded-xl shadow-lg shadow-cyan-500/20'>
                        <BsRobot size={20} />
                    </div> 
                    <h2 className='font-semibold text-white'>PrepPulse</h2>
                </div>
                <p className='text-slate-400 text-sm max-w-xl mx-auto'>
                    AI-powered interview preparation platform designed to improve communication, technical depth, and professional confidence.
                </p>
            </div>
        </div>
    )
}

export default Footer
