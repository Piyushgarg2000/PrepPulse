import React from 'react';
import { motion } from 'motion/react';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const Step3Report = ({report}) => {
  if(!report) {
      return (
        <div className='min-h-screen flex items-center justify-center'>
          <p className='text-slate-400 text-lg'>
            Loading Report...
          </p>
        </div>
      )
  }
  const navigate = useNavigate()
  const {
    finalScore = 0,
    confidence = 0,
    communication = 0,
    correctness = 0,
    questionWiseScore = [],
  } = report;

  const questionScoreData = questionWiseScore.map((score, index) => ({
    name:`Q${index + 1}`,
    score:score.score || 0,
  }))

  const skills = [
    {label: "confidence", value: confidence},
    {label: "communication", value: communication},
    {label: "correctness", value: correctness},
  ];

  let performanceText = "";
  let shortTagline = "";

  if(finalScore >= 8) {
    performanceText = "Ready for job opportunities.";
    shortTagline = "Excellent clarity and structured responses.";
  } else if (finalScore >= 5) {
    performanceText = "Need Minor Improvement before interview.";
    shortTagline = "Good foundation, refine articulation.";
  } else {
    performanceText = "Significant improvement required"
    shortTagline = "Work on Clarity and Confidence."
  }

  const score = finalScore;
  const percentage = (score / 10) * 100;

  const downloadPDf = () => {
    const doc = new jsPDF("p", "mm", "a4");

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    let currentY = 25;

    // ======== TITLE ========
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(34, 197, 94);
    doc.text("AI Interview Performance Report", pageWidth / 2, currentY, { align: "center" });
      currentY += 10;

     // ======== UNDERLINE ========
    doc.setDrawColor(34, 197, 94);
    doc.line(margin, currentY + 2, pageWidth - margin, currentY + 2)
      currentY += 10;

    // ======== FINAL SCORE BOX ========
    doc.setFillColor(240, 253, 244);
    doc.roundedRect(margin, currentY, contentWidth, 20, 4, 4, "F");
    doc.setFontSize(14);
    doc.setTextColor(0 ,0 ,0);
    doc.text(
      `Final Score: ${finalScore}/10`,
      pageWidth / 2,
      currentY + 12,
      { align: "center" }
    );

    currentY += 30;

    // ======== SKILLS TABLE ========
    doc.setFillColor(249, 250, 251);
    doc.roundedRect(margin, currentY, contentWidth, 30, 4, 4, "F");

    doc.setFontSize(12);

    doc.text(`Confidence: ${confidence}`, margin + 10, currentY + 10);
    doc.text(`Communication: ${communication}`, margin + 10, currentY + 18);
    doc.text(`Correctness: ${correctness}`, margin + 10, currentY + 26);

    currentY += 45;

    // ======== ADVICE ========
    let advice = "";

    if(finalScore >= 8) {
      advice = 
        "Excellent performance. Maintain confidence and structure. Continue refining clarity and supporting answers with strong real-world examples.";
    }  else if (finalScore >= 5) {
      advice =
        "Good foundation shown. Improve clarity and structure. Practice delivering concise, confident answers with stronger supporting examples.";
    } else {
      advice =
        "Significant improvement required. Focus on structured thinking, clarity, and confident delivery. Practice answering aloud regularly.";
    }

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(220);
    doc.roundedRect(margin, currentY, contentWidth, 35, 4, 4);

    doc.setFont("helvetica", "bold");
    doc.text("Proffessional Advice", margin + 10, currentY + 10);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const splitAdvice = doc.splitTextToSize(advice, contentWidth - 20);
    doc.text(splitAdvice, margin + 10, currentY + 20);

    currentY += 50;

    // ======== QuestionTable ========
    autoTable(doc, {
      startY: currentY,
      margin: { left: margin, right: margin },
      head: [["#", "Question", "Score", "Feedback"]],
      body: questionWiseScore.map((q, index) => [
        `${index + 1}`,
        q.questionText || q.question || "N/A",
        `${q.score ?? 0}/10`,
        q.feedback,
      ]),
      styles: {
        fontSize: 9,
        cellPadding: 5,
        valign: "top",
      },
      headStyles: {
        fillColor: [34, 197, 94],
        textColor: 255,
        halign: "center",
      },
      columnStyles: {
        0: { cellWidth: 10, halign: "center" }, // Index column
        1: { cellWidth: 55 }, // Question column
        2: { cellWidth: 20, halign: "center" }, // Score column
        3: { cellWidth: "auto" }, // Feedback column
      },
      alternateRowStyles: {
        fillColor: [249, 250, 251],
      },
    });

    doc.save("AI_Interview_Report.pdf");
  }

  return (
    <div className='min-h-screen px-5 sm:px-6 lg:px-10 py-8'>
      <div className='mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div className='mb-10 w-full flex items-center gap-4 flex-wrap'>
          <button 
          onClick={() => navigate(-1)}
          className='mt-1 p-3 rounded-full border border-white/10 bg-white/5 shadow-lg shadow-black/20 hover:bg-white/10 transition backdrop-blur-xl'>
            <FaArrowLeft className='text-slate-200' />
          </button>
          <div className=''>
            <h1 className='text-3xl font-bold flex-nowrap text-white'>
              Interview Analytics Dashboard
            </h1>
            <p className='text-slate-400 mt-2'>
              AI-Powered performance insights
            </p>
          </div>
        </div>
        <button
        onClick={downloadPDf} 
        className='bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 hover:opacity-90 text-white py-3 px-4 rounded-xl shadow-lg shadow-cyan-500/20 transition-all duration-300 font-semibold text-sm sm:text-base text-nowrap'>Download PDF</button>
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8'>
        <div className='space-y-6'>
          <motion.div
          className='rounded-3xl border border-white/10 bg-slate-950/70 p-6 sm:p-8 text-center shadow-[0_20px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}>
            <h3 className='text-slate-400 mb-4 sm:mb-6 text-sm sm:text-base'>Overall Performance</h3>
            <div className='relative w-20 h-20 sm:w-25 sm:h-25 mx-auto'>
                        <CircularProgressbar 
                        value={percentage} 
                        text={`${score}/10`}
                        styles={buildStyles({
                            textSize: "18px",
                            pathColor: "#10b981",
                            textColor: "#ef4444",
                            trailColor:"#e5e7eb",
                        })}
                        />
                    </div>

                    <p className='text-slate-500 mt-3 text-xs sm:text-sm'>
                      Out of 10
                    </p>
                    <div className='mt-4'>
                      <p className='font-semibold text-white text-sm sm:text-base'>
                        {performanceText}
                      </p>
                      <p className='text-slate-400 text-xs sm:text-sm mt-1'>{shortTagline}</p>
                    </div>
          </motion.div>
          <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className='rounded-3xl border border-white/10 bg-slate-950/70 p-6 sm:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl'>
            <h3 className='text-base sm:text-lg font-semibold text-slate-200 mb-6'>
              Skill Evaluation
            </h3> 
            <div className='space-y-5'>
              {
                skills.map((skill, index) => (
                  <div key={index}>
                    <div className='flex justify-between mb-2 text-sm sm:text-base'>
                      <span>{skill.label}</span>
                      <span className='font-semibold text-cyan-300 '>{skill.value}</span>
                    </div>
                    <div className='bg-white/10 h-2 sm:h-3 rounded-full'>
                      <div 
                      className='bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 h-full rounded-full'
                      style={{ width: `${skill.value * 10}%`}}></div>
                    </div>
                  </div>
                ))
              }
            </div>
          </motion.div>
        </div>
        <div className='lg:col-span-2 space-y-6'>
          <motion.div 
          initial= {{ opacity: 0 }}
          animate= {{ opacity: 1 }}
          className='rounded-3xl border border-white/10 bg-slate-950/70 p-5 sm:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl'>
            <h3 className='text-base sm:text-lg font-semibold text-slate-200 mb-4 sm:mb-6'>
              Performance Trend
            </h3>
            <div className='h-64 sm:h-72'>
              <ResponsiveContainer width="100%" height="100%" > 
                <AreaChart data={questionScoreData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="score" stroke="#22c55e" fill="#bbf7d0" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className='rounded-3xl border border-white/10 bg-slate-950/70 p-5 sm:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl'>
            <h3 className='text-base sm:text-lg font-semibold text-slate-200 mb-6'>
              Question Breakdown
            </h3>
            <div className='space-y-6'>
              {questionWiseScore.map((q, index) => (
                <div 
                key={index}
                className='rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6'>
                  <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4'>
                    <div>
                      <p className='text-sm text-slate-500'>
                        Question {index + 1}
                      </p> 
                      <p className='font-semibold text-white text-sm sm:text-base leading-relaxed'>
                        {q.questionText || q.question || "Question not available"}
                      </p>
                    </div>
                    <div className='bg-emerald-500/15 text-emerald-300 border border-emerald-400/20 px-3 py-1 rounded-full font-bold text-xs sm:text-sm w-fit'>
                      {q.score ?? 0}/10
                    </div>
                  </div>

                  <div className='rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4'>
                    <p className='text-xs text-cyan-300 font-semibold mb-1'>
                      AI Feedback
                    </p>
                    <p className='text-sm text-slate-300 leading-relaxed'>
                      {q.feedback && q.feedback.trim() !== "" 
                      ? q.feedback 
                      : "No Feedback Available for this question."}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Step3Report
