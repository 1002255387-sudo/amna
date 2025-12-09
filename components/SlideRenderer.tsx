import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../types';
import { CheckCircle2, Star } from 'lucide-react';

interface Props {
  data: SlideData;
}

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

export const SlideRenderer: React.FC<Props> = ({ data }) => {
  
  // Slide 1: Intro
  if (data.type === 'intro') {
    return (
      <div className="flex flex-col md:flex-row h-full rounded-2xl overflow-hidden shadow-2xl">
        {/* Right Side (Hebrew layout means this appears first in RTL) */}
        <div className="bg-teal-100 flex-1 p-8 md:p-12 flex flex-col justify-center text-teal-900">
          <h2 className="text-4xl md:text-6xl font-black mb-6 border-b-4 border-teal-500 pb-2">{data.content.right.title}</h2>
          <p className="text-xl font-bold mb-6">{data.content.right.subtitle}</p>
          <ul className="space-y-4">
            {data.content.right.sections.map((sec: any, idx: number) => (
              <li key={idx} className="flex flex-col">
                {sec.label && <span className="font-bold text-teal-700 text-lg">{sec.label}</span>}
                <span className="text-lg">{sec.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Left Side */}
        <div className="bg-slate-800 flex-1 p-8 md:p-12 flex flex-col justify-center text-white">
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-slate-200 border-b-4 border-slate-500 pb-2">{data.content.left.title}</h2>
          <ul className="space-y-6">
            {data.content.left.items.map((item: string, idx: number) => (
              <li key={idx} className="text-xl md:text-2xl font-light flex items-center gap-3">
                <div className="w-2 h-2 bg-white rounded-full" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="absolute bottom-4 left-0 right-0 text-center px-8 hidden md:block">
           <p className="bg-white/90 inline-block px-4 py-2 rounded-lg text-slate-800 shadow-sm font-medium border border-slate-200">{data.content.footer}</p>
        </div>
      </div>
    );
  }

  // Slide 2: Circle Diagram
  if (data.type === 'circle') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-4">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">{data.title}</h2>
        <div className="relative w-full max-w-4xl aspect-[16/9] flex items-center justify-center">
          
          {/* Outer Layer */}
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-[600px] h-[600px] rounded-full border-4 border-dashed border-blue-200 absolute animate-spin-slow opacity-30"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full z-10">
             <div className="col-span-1 space-y-4">
                 <div className="bg-blue-600 text-white p-4 rounded-xl shadow-lg">
                    <h3 className="font-bold border-b border-blue-400 pb-2 mb-2">מעגל חיצוני</h3>
                    <ul className="text-sm space-y-2 list-disc list-inside">
                        {data.content.outerCircle.map((it:string, i:number) => <li key={i}>{it}</li>)}
                    </ul>
                 </div>
                 <div className="bg-green-600 text-white p-4 rounded-xl shadow-lg">
                    <h3 className="font-bold border-b border-green-400 pb-2 mb-2">מעגל פנימי</h3>
                    <ul className="text-sm space-y-2 list-disc list-inside">
                        {data.content.innerCircle.map((it:string, i:number) => <li key={i}>{it}</li>)}
                    </ul>
                 </div>
             </div>

             <div className="col-span-1 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-teal-400 to-green-500 flex items-center justify-center text-center p-6 shadow-2xl text-white font-black text-2xl border-8 border-white ring-4 ring-teal-100">
                    {data.content.center}
                </div>
             </div>

             <div className="col-span-1 flex flex-col justify-center space-y-2">
                {data.content.list.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded bg-orange-400 shadow-sm`} />
                        <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 3, 6, 11: Text Highlight / Content
  if (data.type === 'text-highlight') {
    return (
      <div className="h-full flex flex-col justify-center p-8 max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-blue-900 mb-12 bg-clip-text text-transparent bg-gradient-to-l from-blue-900 to-indigo-600 pb-2">
            {data.title}
        </h2>
        <div className="space-y-8">
          {data.content.map((paragraph: string, idx: number) => (
            <motion.p 
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className={`text-xl md:text-2xl leading-relaxed text-slate-700 p-6 rounded-r-xl border-r-4 ${idx % 2 === 0 ? 'bg-blue-50 border-blue-500' : 'bg-purple-50 border-purple-500'}`}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </div>
    );
  }

  // Slide 4: Grid Cards
  if (data.type === 'grid-cards') {
    return (
      <div className="h-full p-4 flex flex-col">
        <h2 className="text-4xl font-bold text-center text-blue-900 mb-8">{data.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 overflow-y-auto">
          {data.content.map((item: any, idx: number) => (
            <motion.div 
              key={idx}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-shadow flex flex-col items-center text-center"
            >
              <div className="bg-indigo-100 p-4 rounded-full mb-4 text-indigo-600">
                <item.icon size={40} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3 bg-indigo-50 px-3 py-1 rounded-lg w-full">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // Slide 5: Timeline/Process
  if (data.type === 'timeline') {
    return (
      <div className="h-full p-8 flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">{data.title}</h2>
        <h3 className="text-xl text-slate-500 mb-12">{data.subtitle}</h3>
        
        <div className="flex flex-wrap justify-center gap-4 max-w-6xl">
           {data.content.map((item: any, idx: number) => (
               <motion.div 
                key={idx}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="w-36 md:w-40 flex flex-col items-center"
               >
                   <div className="w-16 h-16 md:w-20 md:h-20 bg-white border-4 border-indigo-200 rounded-2xl flex items-center justify-center text-indigo-600 shadow-md mb-4 z-10 relative">
                        <item.icon size={32} />
                   </div>
                   <h4 className="font-bold text-center text-slate-800 mb-1">{item.title}</h4>
                   <p className="text-xs text-center text-slate-500">{item.desc}</p>
                   {idx < data.content.length - 1 && (
                       <div className="hidden md:block absolute w-8 h-1 bg-indigo-100 transform translate-x-[-80px] translate-y-[40px] -z-0" />
                   )}
               </motion.div>
           ))}
        </div>
      </div>
    );
  }

  // Slide 7: Goals
  if (data.type === 'goals') {
    return (
      <div className="h-full p-8 flex flex-col justify-center">
        <h2 className="text-5xl font-black text-right text-indigo-900 mb-12 border-b border-indigo-100 inline-block w-fit pb-4 pr-4">
           {data.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.content.map((item: any, idx: number) => (
                <motion.div 
                    key={idx}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: idx * 0.1 }}
                    className="flex flex-col items-start bg-slate-50 p-6 rounded-xl hover:bg-white hover:shadow-lg transition-all"
                >
                    <span className="text-4xl font-black text-indigo-200 mb-2">{item.id}</span>
                    <p className="text-lg font-medium text-slate-700 leading-snug">{item.text}</p>
                </motion.div>
            ))}
        </div>
      </div>
    );
  }

  // Slide 8, 9: List
  if (data.type === 'list') {
    return (
      <div className="h-full p-8 flex flex-col justify-center max-w-4xl mx-auto">
        <div className="bg-indigo-900 text-white py-3 px-8 rounded-full self-center mb-10 shadow-lg">
             <h2 className="text-2xl font-bold">{data.title}</h2>
        </div>
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"></div>
            
            <ul className="space-y-4 md:space-y-6">
                {data.content.map((item: string, idx: number) => (
                    <motion.li 
                        key={idx}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-4 text-slate-200 text-lg md:text-xl"
                    >
                        <div className="mt-1.5 min-w-[10px]">
                            {data.id === 9 ? <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> : <div className="w-2 h-2 bg-pink-400 rounded-full" />}
                        </div>
                        <span>{item}</span>
                    </motion.li>
                ))}
            </ul>
            {data.extra && (
                <div className="mt-8 flex justify-center">
                    <span className="bg-yellow-400 text-slate-900 font-black px-6 py-2 rounded-full transform -rotate-3 shadow-lg text-xl">{data.extra}</span>
                </div>
            )}
        </div>
      </div>
    );
  }

  // Slide 10: Columns
  if (data.type === 'columns') {
    return (
      <div className="h-full p-4 flex flex-col">
          <div className="text-center mb-8">
             <h2 className="text-3xl font-black text-slate-800">{data.title}</h2>
             <span className="inline-block bg-lime-300 text-slate-900 px-3 py-1 rounded text-sm font-bold mt-2">{data.subtitle}</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
              {data.content.map((col: any, idx: number) => (
                  <motion.div 
                    key={idx}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.15 }}
                    className="flex flex-col"
                  >
                      <div className={`${col.color} text-white p-6 rounded-t-2xl h-32 flex items-center justify-center text-center shadow-md`}>
                          <h3 className="text-xl font-bold leading-tight">{col.title}</h3>
                      </div>
                      <div className="bg-slate-50 flex-1 p-4 rounded-b-2xl shadow-sm border border-slate-100 space-y-3">
                          {col.items.map((item: string, i: number) => (
                              <div key={i} className="bg-white p-3 rounded-lg shadow-sm text-center text-sm font-medium text-slate-700 border border-slate-100">
                                  {item}
                              </div>
                          ))}
                      </div>
                  </motion.div>
              ))}
          </div>
          
          <div className="flex items-center gap-2 mt-4 text-slate-800 font-bold bg-lime-200 px-4 py-2 rounded self-start">
             <div className="w-4 h-4 bg-slate-800" />
             <span>חובה</span>
          </div>
      </div>
    );
  }

  return <div>Slide Type Not Supported</div>;
};
