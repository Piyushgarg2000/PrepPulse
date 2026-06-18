import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverURL } from '../App.jsx';
import { FaArrowLeft } from 'react-icons/fa';


function InterviewHistory() {
  const [interviews, setInterviews] = useState([]);
  const Navigate = useNavigate();

 

    useEffect(() => {
      const getMyInterviews = async () => {
        try {
          const result = await axios.get(serverURL + "/api/interview/get-interview", { withCredentials: true });
          const data = Array.isArray(result.data) ? result.data : result.data?.interviews;
          setInterviews(Array.isArray(data) ? data : []);
        } catch (error) {
          console.log(error)
          setInterviews([]);
        }
    }
    getMyInterviews();
    }, [])

  return (
    <div className='min-h-screen py-10'>
      <div className='w-[90vw] lg:w-[70vw] max-w-[90%] mx-auto'>
        <div className='mb-10 w-full flex items-center gap-4 flex-wrap'>
          <button 
          onClick={() => Navigate(-1)}
          className='mt-1 p-3 rounded-full border border-white/10 bg-white/5 shadow-lg shadow-black/20 hover:bg-white/10 transition backdrop-blur-xl'>
            <FaArrowLeft className='text-slate-200' />
          </button>
          <div className=''>
            <h1 className='text-3xl font-bold flex-nowrap text-white'>
              Interview History
            </h1>
            <p className='text-slate-400 mt-2'>
              Track your past interviews and review your performance to improve for the future.
            </p>
          </div>
        </div>

        {interviews?.length === 0 ? (
          <div className='rounded-3xl border border-white/10 bg-slate-950/70 p-10 shadow-[0_20px_80px_rgba(0,0,0,0.2)] text-center backdrop-blur-xl'>
            <p className='text-slate-400'>
              No interviews found. <a href='/interview' className='text-cyan-300 hover:underline'>Start your first interview</a>
            </p>
          </div>
        ) : (
          <div className='grid gap-6'>
            {interviews.map((item,index)=> (
                <div 
                onClick={()=>Navigate(`/report/${item._id}`)}
                key={index}
                className='rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_100px_rgba(56,189,248,0.14)] transition-all duration-300 cursor-pointer backdrop-blur-xl'>
                  <div className='flex flex-col md:flex-row ms:items-center md:justify-between gap-4s'>
                    
                    <div>
                      <h3 className='text-lg font-semibold text-white'>
                        {item.role}
                      </h3>
                      <p className='text-slate-400 text-sm mt-1'>
                        {item.experience} . {item.mode}
                      </p>
                      <p className='text-xs text-slate-500 mt-2'>
                        {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    
                    <div className='flex items-center gap-6'>
                      {/* SCORE */}
                      <div className='text-right'>
                        <p className='text-xl font-bold text-cyan-300'>
                          {item.finalScore || 0}/10
                        </p>
                        <p className='text-xs text-slate-500'>
                          Overall Score
                        </p>
                      </div>
                      {/* STATUS BADGE */}
                      <span 
                      className={`px-4 py-1 rounded-full text-xs font-medium 
                        ${item.status === "completed"
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/20"
                          : "bg-amber-500/15 text-amber-300 border border-amber-400/20"
                        }`}>
                          {item.status}
                        </span>
                    </div>

                  </div>
                </div>
              ))
            }
          </div>
        )
        }
      </div>
    </div>
  )
}

export default InterviewHistory