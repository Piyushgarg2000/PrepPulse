import React, { use } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { motion } from "motion/react"
import { BsRobot } from "react-icons/bs";
import { BsCoin } from 'react-icons/bs';
import { FaRobot } from "react-icons/fa";
import { FaUserAstronaut } from 'react-icons/fa';
import { HiOutlineLogout } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverURL } from '../App.jsx';
import { setUserData } from '../redux/userSlice';
import AuthModel from './AuthModel.jsx';
// import { IoSparkles } from "react-icons/io5";
// import { FcGoogle } from "react-icons/fc";
// import { set } from 'mongoose';
// import { GiRobotGolem } from "react-icons/gi";

function Navbar() {

    const {userData} = useSelector((state) => state.user);

    const [creditPopup, setCreditPopup] = React.useState(false);
    const [userPopup, setUserPopup] = React.useState(false);
    const [showAuth, setShowAuth] = React.useState(false);

    const navigate = useNavigate();

    const dispatch = useDispatch();

    const handleClickLogout = async () => {
        try {
            await axios.post(serverURL + "/api/auth/logout", {}, 
                {withCredentials: true}
            );
            dispatch(setUserData(null));
            setCreditPopup(false);
            setUserPopup(false);
            navigate("/");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    return (
        <div className='flex justify-center px-4 pt-6'>
            <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{duration: 0.5}}
            className='w-full max-w-6xl rounded-[28px] border border-white/10 bg-slate-950/70 backdrop-blur-xl px-6 sm:px-8 py-4 flex justify-between items-center relative shadow-[0_20px_80px_rgba(0,0,0,0.35)]'> 
                <div className='flex items-center gap-3 cursor-pointer'>
                    <div className='bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 text-slate-950 p-2 rounded-xl shadow-lg shadow-emerald-500/20'>
                        <BsRobot size={20} />
                    </div>
                    <div className='hidden md:block'>
                        <h1 className='font-semibold text-lg text-white'>PrepPulse</h1>
                        <p className='text-xs text-slate-400 -mt-0.5'>AI interview cockpit</p>
                    </div>
                </div>

                <div className='flex items-center gap-6 relative'>
                    <div className='relative'>
                        <button 
                        onClick={() => {
                            if(!userData) {
                                setShowAuth(true);
                                return;
                            }
                            setCreditPopup(!creditPopup);
                            setUserPopup(false);
                        }}
                        className='flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-md text-slate-100 hover:bg-white/10 transition'>
                            <BsCoin size={20} />
                            {userData?.credits || 0}
                        </button>
                        {creditPopup && (
                            <div className='absolute right-[-50px] mt-3 w-64 rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-black/30 p-5 z-50 backdrop-blur-xl'>
                                <p className='text-sm text-slate-300 mb-4'>Need more credits? <br /> Upgrade your plan at any time.</p>
                                <button
                                onClick={() => navigate("/pricing")}
                                className='w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-2 rounded-xl text-sm cursor-pointer hover:opacity-90 transition'>
                                    Upgrade Now
                                </button>
                            </div>
                        )}
                    </div>

                    <div className='relative'>
                        <button 
                        onClick={() => {
                            if(!userData) {
                                setShowAuth(true);
                                return;
                            }
                            setUserPopup(!userPopup);
                            setCreditPopup(false);
                        }}
                        className='w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 text-slate-950 flex items-center justify-center font-semibold shadow-lg shadow-cyan-500/10'>
                            {userData ? userData?.name.slice(0,1).toUpperCase() : <FaUserAstronaut size={17} />}
                        </button>
                        {userPopup && (
                            <div className='absolute right-0 mt-3 w-48 rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-black/30 p-4 z-50 backdrop-blur-xl'>
                                <p className='text-md text-cyan-300 font-medium mb-1'>
                                    {userData?.name}
                                </p>
                                <button 
                                onClick={() => navigate("/history")}
                                className='w-full text-left text-sm py-2 hover:text-white text-slate-300'>
                                    Interview History
                                </button>
                                <button 
                                onClick={handleClickLogout}
                                className='w-full text-left text-sm py-2 flex items-center gap-2 text-rose-400'>
                                    <HiOutlineLogout size={16} />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>

            {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}

        </div>
  )
}

export default Navbar
