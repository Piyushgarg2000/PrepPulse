import React from 'react';
import axios from "axios";
import { motion } from "motion/react"
import { FaRobot, FaTimes } from "react-icons/fa";
import { IoSparkles } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import { serverURL } from '../App.jsx';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice.js';
import AuthModel from '../components/AuthModel.jsx'; 

// const serverURL = import.meta.env.VITE_SERVER_URL || "http://localhost:5000";

function Auth({isModel = false, onClose}) {

  const dispatch = useDispatch();
  const [authError, setAuthError] = React.useState("");

  const handleGoogleAuth = async () => {
    try {
      setAuthError("");
      const response = await signInWithPopup(auth, provider);
      let User = response.user
      let name = User.displayName
      let email = User.email
      
      const result = await axios.post(serverURL + "/api/auth/google",
        {name, email}, 
        {withCredentials: true}
      );
      dispatch(setUserData(result.data));
    } catch (error) {
      console.error(error);
      setAuthError(error?.code || error?.message || "Google sign-in failed");
      dispatch(setUserData(null));
    }
  }

  return (
    <div className={`
      w-full 
      ${isModel ? "py-4" : "min-h-screen flex items-center justify-center px-4 py-20"}
    `}>
      <motion.div
      initial={{ opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{duration: 0.6}}
      className={`
        relative w-full 
        ${isModel ? "p-6 sm:p-12 rounded-[24px] sm:rounded-[32px]" : "max-w-md p-6 sm:p-8 rounded-[28px]"}
        border border-white/10 bg-slate-950/80 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.4)]
      `}>
        {isModel && onClose && (
          <button 
            onClick={onClose}
            className='absolute top-4 right-4 sm:top-6 sm:right-6 text-slate-400 hover:text-white transition-colors focus:outline-none cursor-pointer'
            aria-label="Close"
          >
            <FaTimes size={18} />
          </button>
        )}
        <div className='flex items-center justify-center gap-3 mb-6'>
          <div className='bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 text-slate-950 p-2 rounded-xl'>
            <FaRobot size={18} />
          </div>
          <h2 className='font-semibold text-lg text-white'>PrepPulse</h2>  
        </div>    
        <h1 className='text-2xl sm:text-3xl font-semibold text-center leading-snug mb-4 text-white'>Continue with PrepPulse{" "}
          <span className='bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500 text-slate-950 px-3 py-1 rounded-full inline-flex items-center gap-2 mt-2 sm:mt-0'>
            <IoSparkles size={16} />
            AI Smart Interview
          </span>
        </h1>
        <p className='text-slate-400 text-center text-sm sm:text-base leading-relaxed mb-8'>
          Sign in to your PrepPulse account to access your personalized dashboard, AI powered mock interviews, track your progress, and and unlock detailed performance insights. 
        </p>
        <motion.button 
        onClick={handleGoogleAuth}
        whileHover={{ opacity: 0.9, scale: 1.03 }}
        whileTap={{ opacity: 1, scale: 0.98}}
        className='w-full flex items-center justify-center gap-3 py-3 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20 cursor-pointer'>
          <FcGoogle size={20} />
          Continue with Google
        </motion.button>

        {authError && (
          <p className='mt-4 text-sm text-red-600 text-center break-words'>
            {authError}
          </p>
        )}
      </motion.div>
    </div>
  )
}

export default Auth;