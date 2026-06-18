import React, { useEffect, useState, useRef } from 'react'
import 'regenerator-runtime/runtime';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import maleVideo from "../assets/videos/male.mp4"
import femaleVideo from "../assets/videos/female.mp4";
import Timer from './Timer.jsx';
import { serverURL } from '../App.jsx';
import { motion } from 'motion/react';
import { FaArrowRight, FaMicrophone , FaMicrophoneSlash } from 'react-icons/fa';
import axios from 'axios';

function Step2Interview({interviewData, onFinish}) {
  
  const {interviewId, questions, username} = interviewData;
  const [isIntroPhase, setIsIntroPhase] = React.useState(true);
  const [isMicOn, setisMicOn] = useState(true);
  const [isAIPlaying, setIsAIPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [timeLeft, setTimeLeft] = useState(questions[currentIndex]?.timeLimit || 60);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceGender, setVoiceGender] = useState(maleVideo);
  const [subtitle, setSubtitle] = useState("");
  const micEnabledRef = useRef(isMicOn);
  const aiPlayingRef = useRef(isAIPlaying);
  const videoRef = useRef(null);
  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();
  const transcriptRef = useRef("");
  const lastRestartRef = useRef(0);

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    micEnabledRef.current = isMicOn;
  }, [isMicOn]);

  useEffect(() => {
    aiPlayingRef.current = isAIPlaying;
  }, [isAIPlaying]);

  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;

      // try known for Female voices
      const femaleVoices = 
      voices.find(v => 
        v.name.toLowerCase().includes("zira") ||
        v.name.toLowerCase().includes("susan") ||
        v.name.toLowerCase().includes("female") ||
        v.name.toLowerCase().includes("samantha") 
      )
      if (femaleVoices) {
        setSelectedVoice(femaleVoices);
        setVoiceGender("female")
        return;
      }

      // try known for male voices
      const maleVoices =
      voices.find(v =>
        v.name.toLowerCase().includes("david") ||
        v.name.toLowerCase().includes("john") ||
        v.name.toLowerCase().includes("male") ||
        v.name.toLowerCase().includes("mark") 
      )
      if (maleVoices) {
        setSelectedVoice(maleVoices);
        setVoiceGender("male");
        return;
      }

      // fallback to first voice
      setSelectedVoice(voices[0]);
      setVoiceGender("male");

    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [])

  const videoSource = (voiceGender === "male") ? maleVideo : femaleVideo;

  const commitTranscript = () => {
    const currentTranscript = transcriptRef.current;
    if (currentTranscript) {
      setAnswer(prev => prev ? prev + " " + currentTranscript : currentTranscript);
      resetTranscript();
      transcriptRef.current = "";
    }
  };

  const startMic = () => {
    if (!aiPlayingRef.current) {
      commitTranscript();
      SpeechRecognition.startListening({ continuous: true, language: 'en-US' })
        .catch(err => console.error("startListening failed:", err));
    }
  };

  const stopMic = () => {
    commitTranscript();
    SpeechRecognition.stopListening();
  };

  // ---------- Speak Function ------------- //
  const speakText = (text) => {
    return new Promise((resolve) => {
      if (!window.speechSynthesis || !text ) {
        resolve();
        return;
      }
      window.speechSynthesis.cancel();

      // Add natural pause after commas and periods
      const humanText = text        
        .replace(/,/g, ", ...")
        .replace(/\./g, ". ...");

        const utterance = new SpeechSynthesisUtterance(humanText);

        utterance.voice = selectedVoice;

        // Human Like Pase
        utterance.rate = 0.92; // Slightly slower than normal
        utterance.pitch = 1.05; // Small warmth increase
        utterance.volume = 1; // Full volume

        utterance.onstart = () => {
          setIsAIPlaying(true);
          aiPlayingRef.current = true;
          stopMic();
          videoRef.current?.play();
        };

        utterance.onend = () => {
          videoRef.current?.pause();
          videoRef.current.currentTime = 0;
          setIsAIPlaying(false);
          aiPlayingRef.current = false;

          if (isMicOn) {
            startMic();
          }

          setTimeout(() => {
            setSubtitle("");
            resolve();
          },300);
        }

        setSubtitle(text);

        window.speechSynthesis.speak(utterance);
    })
  }

  useEffect(() => {
    if(!selectedVoice) return;

    const runIntro = async () => {
      if(isIntroPhase) {
        await speakText(
          `Hi ${username || 'there'}, it's great to meet you today. I hope you're feeling confident and ready.`
        );

        await speakText(
          `I'll ask you a few questions. Just answer naturally, and take your time. Let's begin.`
        );
        setIsIntroPhase(false);
      } else if(currentQuestion) {
        await new Promise(r => setTimeout(r, 500))

        // If last question (Very Hard)
        if(currentIndex === questions.length - 1) {
          await speakText
          (
            "Alright, this one might be a bit more challenging."
          )
        }
          await speakText(currentQuestion?.questionText || currentQuestion?.question || "");
        
          if (isMicOn) {
            startMic();
          }
        
      }
    }

    runIntro();
  } , [selectedVoice, isIntroPhase, currentIndex, currentQuestion])

  useEffect(() => {
    if(isIntroPhase)return;
    if(!currentQuestion)return;
    if(isSubmitting)return;
    setTimeLeft(currentQuestion.timeLimit || 60);

    const timer = setInterval(() => {
      setTimeLeft((pre) => {
        if(pre <= 1) {
          clearInterval(timer);
          return 0;
        }
        return pre - 1;
      })
    }, 1000)
    return () => clearInterval(timer);
    
  },[isIntroPhase, currentIndex, currentQuestion, isSubmitting])

  // Native speech setup replaced with react-speech-recognition

  const wasListeningRef = useRef(false);
  
  useEffect(() => {
    // If it just stopped listening (e.g. browser auto-paused due to silence), commit the text.
    if (wasListeningRef.current && !listening) {
      commitTranscript();
    }
    wasListeningRef.current = listening;
  }, [listening]);

  useEffect(() => {
    if (isMicOn && !isAIPlaying && !listening && !isSubmitting && !isIntroPhase && !aiPlayingRef.current) {
      const now = Date.now();
      if (now - lastRestartRef.current < 1500) return;
      lastRestartRef.current = now;
      console.log("Auto-restarting speech recognition...");
      SpeechRecognition.startListening({ continuous: true, language: 'en-US' })
        .catch(err => console.error("Auto-restart startListening failed:", err));
    }
  }, [isMicOn, isAIPlaying, listening, isSubmitting, isIntroPhase]);

  const toggleMic = () => {
    if (isMicOn) {
      stopMic();
    } else {
      startMic();
    }
    setisMicOn(!isMicOn);
  }

  const submitAnswer = async () => {
    if(isSubmitting)return;
    
    // Capture the final combined answer before stopMic commits asynchronously
    const finalAnswer = (answer + (transcriptRef.current ? " " + transcriptRef.current : "")).trim();
    
    stopMic();
    setIsSubmitting(true);

    try {
      const result = await axios.post(serverURL + "/api/interview/submit-answer", {
        interviewId,
        questionIndex : currentIndex,
        answer: finalAnswer,
        timeTaken: currentQuestion.timeLimit - timeLeft,
      }, {withCredentials: true});

      setFeedback(result.data.feedback)
      speakText(result.data.feedback)
      setIsSubmitting(false)
    } catch (error) {
      console.log(error);
      setIsSubmitting(false);
    }
  }

  const handleNext = async () => {
    setAnswer("");
    setFeedback("");

    if(currentIndex + 1 >= questions.length) {
      finishInterview();
      return
  }

  await speakText("Alright, let's move to the next question.");

  setCurrentIndex(currentIndex + 1);
  setTimeout(() => {
    if(isMicOn) startMic();
  }, 500)
}

const finishInterview = async () => {
  stopMic();
  setisMicOn(false);
  toggleMic(false);
  try {
    const result = await axios.post(serverURL + "/api/interview/finish", {interviewId}, {withCredentials: true});

    console.log(result.data);
    onFinish(result.data);
  } catch (error) {
    console.log(error);

  }
}

useEffect(() => {
  if (isIntroPhase) return;
  if (!currentQuestion) return;

  if (timeLeft === 0 && !isSubmitting && !feedback) {
    submitAnswer();
  }
}, [timeLeft])

useEffect(() => {
  return () => {
    SpeechRecognition.stopListening();
    window.speechSynthesis.cancel();
  }
}, [])

  return (
    <div className='min-h-screen flex items-center justify-center p-4 sm:p-6'>
      <div className='w-full max-w-350 min-h-[80vh] rounded-[32px] border border-white/10 bg-slate-950/75 shadow-[0_30px_120px_rgba(0,0,0,0.35)] flex flex-col lg:flex-row overflow-hidden backdrop-blur-2xl'>

        {/* ----- video section ------ */}
        <div className='w-full lg:w-[35%] flex flex-col items-center p-6 space-y-6 border-r border-white/10 bg-white/5'>
          <div className='w-full m-w-md rounded-3xl overflow-hidden shadow-2xl shadow-black/30 border border-white/10'>
            <video
            muted
            className='w-full h-auto object-cover'
            src={videoSource}
            key={videoSource}
            ref={videoRef}
            />
          </div>

          {/* subtitle area */}
          {subtitle && (<div className='w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10 backdrop-blur-xl'>
            <p className='text-slate-200 text-sm sm:text-base font-medium text-center leading-relaxed'>{subtitle}</p>
          </div>)}

          {/* timmer */}
          <div className='w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/80 p-6 space-y-5 shadow-xl shadow-black/20'>
            <div className='flex justify-between items-center'>
              <span className='text-sm text-slate-400'>
                Interview status
              </span>
              { isAIPlaying && (<span className='text-sm font-semibold text-cyan-300'>{isAIPlaying ? "AI Speaking" : ""}</span>)}
            </div>
            <div className='h-px bg-white/10'></div>
            <div className='flex justify-center'>
              <Timer timeLeft={timeLeft} totalTime={currentQuestion?.timeLimit || 60} />
            </div>
            <div className='h-px bg-white/10'></div>
            <div className='grid grid-cols-2 gap-6 text-center'>
              <div>
                <span className='text-2xl font-bold text-cyan-300'>{currentIndex + 1}</span>
                <span className='text-xs text-slate-500'>current Question</span>
              </div>

              <div>
                <span className='text-2xl font-bold text-cyan-300'>{questions.length}</span>
                <span className='text-xs text-slate-500'>Total Questions</span>
              </div>
            </div>
          </div>
        </div>

        {/* ----- text Section ------ */}
        <div className='flex-1 flex flex-col p-4 sm:p-6 md:p-8 relative'>
          <h2  className='text-xl sm:text-2xl font-bold text-white mb-6'>PrepPulse Interview</h2>
          {!isIntroPhase && (<div className='relative mb-6 rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-6 shadow-lg shadow-black/10 backdrop-blur-xl'>
            <p className='text-xs sm:text-sm text-slate-400 mb-2'>Question {currentIndex + 1} of {questions.length}</p>
            <div className='text-base sm:text-lg font-semibold text-white leading-relaxed'>{currentQuestion?.questionText}</div>
          </div>)}
          <textarea 
          onChange={(e) => {
            setAnswer(e.target.value);
            resetTranscript();
            transcriptRef.current = "";
          }}
          value={transcript ? (answer ? answer + " " + transcript : transcript) : answer}
          placeholder='Type your answer here...'
          className='flex-1 bg-white/5 p-4 sm:p-6 rounded-3xl resize-none outline-none border border-white/10 focus:ring-2 focus:ring-cyan-400 transition text-white placeholder:text-slate-500 backdrop-blur-xl'></textarea>
          {!browserSupportsSpeechRecognition && (
            <div className='mt-6 rounded-2xl border border-rose-400/20 bg-rose-500/10 text-rose-200 text-sm p-3'>
              Speech recognition is not supported in this browser. Please use Chrome or Edge with HTTPS.
            </div>
          )}
          {!feedback ? (<div className='flex items-center gap-4 mt-6'>
            <motion.div 
            onClick={toggleMic}
            whileTap={{ scale:0.9 }}
            className='w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 text-slate-950 shadow-lg shadow-cyan-500/20'>
              {isMicOn ? <FaMicrophone size={20} /> : <FaMicrophoneSlash size={20} />}
            </motion.div>
            <motion.button
            onClick={submitAnswer}
            disabled={isSubmitting}
            whileTap={{ scale:0.95 }}
            className='flex-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 text-white py-3 sm:py-4 rounded-2xl shadow-lg shadow-cyan-500/20 hover:opacity-90 transition font-semibold disabled:bg-slate-700 disabled:cursor-not-allowed' >
              {isSubmitting?"submitting..":'Submit Answer'}
            </motion.button>
          </div>) : (
            <motion.div 
            initial= {{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='mt-6 rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-5 shadow-sm backdrop-blur-xl'>
              <p className='text-emerald-200 font-medium mb-4'>{feedback}</p>

              <button
              onClick={handleNext} 
              className='w-full bg-gradient-to-r from-emerald-600 to-teal-500 text-white py-3 rounded-xl shadow-md hover:opacity-90 transition flex items-center justify-center gap-1'>
                {currentIndex === questions.length - 1 ? "Finish Interview" : <><span className='font-medium'>Next Question</span><FaArrowRight size={16} /></>}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Step2Interview