import React from 'react'
import { motion } from "motion/react"
import {
  FaUserTie,
  FaBriefcase,
  FaFileUpload,
  FaMicrophoneAlt,
  FaChartLine
} from 'react-icons/fa';
import axios from 'axios';
import { serverURL } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';

const Step1SetUp = ({onStart}) => {

  const  {userData}  = useSelector((state) => state.user);
  const dispatch = useDispatch()
  const [role, setRole] = React.useState("");
  const [experience, setExperience] = React.useState("");
  const [mode, setMode] = React.useState("Technical");
  const [gender, setGender] = React.useState("male");
  const [resumeFile, setResumeFile] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [projects, setProjects] = React.useState([]);
  const [skills, setSkills] = React.useState([]);
  const [resumeText, setResumeText] = React.useState("");
  const [analysisDone, setAnalysisDone] = React.useState(false);
  const [analysing, setAnalysing] = React.useState(false);

  const handleUploadResume = async () =>
  {
    if(!resumeFile || analysing) return;
      setAnalysing(true)

      const formdata = new FormData()
      formdata.append("resume", resumeFile);
    try{
      const result = await axios.post(serverURL + "/api/interview/resume", formdata , {withCredentials:true, timeout: 30000})

      console.log(result.data);

      setRole(result.data.role || "");
      setExperience(result.data.experience || "" );
      setProjects(result.data.projects || []);
      setSkills(result.data.skills || []);
      setResumeText(result.data.resumeText || "");
      setAnalysisDone(true);
      setAnalysing(false);

    } catch (error) {
      console.log(error);
      const status = error?.response?.status;
      const serverMessage = error?.response?.data?.message;
      const message = serverMessage || error?.message || "Resume upload failed";
      alert(status ? `Upload failed (${status}): ${message}` : message);
      setAnalysing(false)
      
    }
  }

  const handleStart = async () => {
    if (userData && userData.credits < 50) {
      alert("Insufficient credits. You need at least 50 credits to start an interview. Please upgrade your plan.");
      return;
    }
    setLoading(true);
    try {
      const result = await axios.post(serverURL + "/api/interview/generate-questions", 
        {
        role, experience, mode, resumeText, projects, skills,
      }, {withCredentials:true})
      console.log(result.data);
      if(userData) {
        dispatch(setUserData({...userData , credits:result.data.creditsLeft}))
      }
      setLoading(false);

      onStart({...result.data, username: userData?.username || userData?.name || "", gender})

    } catch (error) {
      console.log(error);
      setLoading(false)
      
    } 
  }

  return (
    <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
    className='min-h-screen flex items-center justify-center px-4'>
      <div className='w-full max-w-6xl rounded-[32px] border border-white/10 bg-slate-950/75 shadow-[0_30px_120px_rgba(0,0,0,0.35)] grid md:grid-cols-2 overflow-hidden backdrop-blur-2xl'>
        {/* Left side */}
        <motion.div 
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className='relative bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-violet-500/20 p-12 flex flex-col justify-center border-r border-white/10'>

          <h2 className='text-4xl font-bold text-white mb-6'>
            Start Your AI Interview
          </h2>

          <p className='text-slate-300 mb-10'>
            Practice real interviewScenarios powered by AI.
            Improve Communication, technical skills, and confidence.
          </p>

          <div className='space-y-5'>
            {
              [
                {
                  icon: <FaUserTie 
                  className='text-green-600 text-xl' />,
                  text: "Choose Role & Experience"
                },
                {
                  icon: <FaMicrophoneAlt
                  className='text-green-600 text-xl' />,
                  text: "Smart Voice Interview"
                },
                {
                  icon: <FaChartLine
                  className='text-green-600 text-xl' />,
                  text: "Performance Analytics"
                }
              ].map((item,index) => (
                <motion.div 
                key={index}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.15 }}
                whileHover={{ scale: 1.03 }}
                className='flex items-center space-x-4 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10 cursor-pointer backdrop-blur-xl'>
                  {item.icon}
                  <span className='text-slate-100 font-medium'>{item.text}</span>
                </motion.div>
              ))
            }
          </div>

        </motion.div>

        {/* Right side */}
        <motion.div 
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className='p-12 bg-transparent'>
          <h2 className='text-3xl font-bold text-white mb-8'>
            Interview SetUp
          </h2>

          <div className='space-y-6'>
            <div className='relative'>
              <FaUserTie className='absolute top-4 left-4 text-gray-400' />
              <input 
              type="text" 
              placeholder='Enter role' 
              className='w-full pl-12 pr-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none transition backdrop-blur-xl' 
              onChange={(e) => setRole(e.target.value)} 
              value={role} />
            </div>

            <div className='relative'>
              <FaBriefcase className='absolute top-4 left-4 text-gray-400' />
              <input 
              type="text" 
              placeholder='Experience (e.g. 2 years)' 
              className='w-full pl-12 pr-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none transition backdrop-blur-xl' 
              onChange={(e) => setExperience(e.target.value)} 
              value={experience} />

            </div>

            <select 
              value={mode} 
              onChange={(e) => setMode(e.target.value)}
              className='w-full py-3 px-4 rounded-2xl border border-white/10 bg-white/5 text-white focus:ring-2 focus:ring-cyan-400 outline-none transition backdrop-blur-xl'>

              <option value="Technical">Technical Interview</option>
              <option value="HR">HR Interview</option>
              <option value="Managerial">Managerial Interview</option>

              </select>

              {!analysisDone && (
                <motion.div 
                whileHover={{scale: 1.02}}
                onClick={() => document.getElementById("resume-upload").click()}
                className='border-2 border-dashed border-white/20 rounded-2xl p-8 text-center cursor-pointer hover:border-cyan-400/60 hover:bg-white/5 transition'> 
                  <FaFileUpload 
                  className='text-4xl mx-auto text-cyan-300 mb-3' />

                  <input 
                  accept='application/pdf'
                  type="file" 
                  id="resume-upload" 
                  className='hidden'
                  onChange={(e) => setResumeFile(e.target.files[0])}
                  />
                  <p 
                  className='text-slate-400 font-medium'>
                  {resumeFile ? resumeFile.name : "Click to upload resume (optional)"}
                  </p>

                  {resumeFile && (
                    <motion.button
                    whileHover={{ scale:1.02 }}
                    onClick={(e) => {e.stopPropagation(); handleUploadResume();}}
                    className='mt-4 bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 text-white px-5 py-2 rounded-xl hover:opacity-90 transition'>
                      {analysing ? "Analysing..." : "Analyse Resume"}

                    </motion.button>
                  )}

                </motion.div>
              )}

              {analysisDone && (
                <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className='border border-white/10 rounded-2xl p-5 space-y-4 bg-white/5 backdrop-blur-xl'>
                  <h3
                  className='text-lg font-semibold text-white'>
                    Resume Analysis result
                  </h3>

                  {projects.length >0 &&(
                    <div>
                    <p className='font-medium text-slate-200 mb-1'>Projects:</p>
                    <ul className='list-disc list-inside text-slate-300 space-y-1'>
                      {projects.map((project,index) => (
                        <li key={index}>{project}</li>
                      ))}
                    </ul>
                    </div>
                  )}

                  {skills.length >0 &&(
                    <div>
                    <p className='font-medium text-slate-200 mb-1'>Skills:</p>
                    <div className='flex flex-wrap gap-2'>
                      {skills.map((skill,index) => (
                        <span key={index} className='rounded-full border border-white/10 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-violet-500/20 px-3 py-1 text-sm text-cyan-100'>{skill}</span>
                      ))}
                    </div>
                    </div>
                  )}

                </motion.div>
              )}

              {userData && userData.credits < 50 && (
                <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className='text-center text-sm text-rose-300 font-medium'>
                  Low credits ({userData.credits}). You need at least 50 to start an interview.
                </motion.p>
              )}

              <motion.button 
              onClick={handleStart}
              disabled={!role || !experience || loading || (userData && userData.credits < 50)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className='w-full disabled:bg-slate-700 bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 hover:opacity-90 text-white py-3 rounded-full text-lg font-semibold transition duration-300 shadow-lg shadow-cyan-500/20'>
                {loading ? "Starting..." : "Start Interview"}
              </motion.button>
          </div>
        </motion.div>
      </div>
      
    </motion.div>
  )
}

export default Step1SetUp
