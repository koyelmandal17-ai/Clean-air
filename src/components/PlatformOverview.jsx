import React from 'react';
import {
  Camera,
  CloudSun,
  Orbit,
  CalendarClock,
  BellRing,
  ListTodo,
  Smartphone,
  Cpu,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function PlatformOverview({ language }) {
  const features = [
    {
      title: language === 'EN' ? 'AI Image Detection' : 'एआई छवि जांच',
      description: language === 'EN' ? 'Instantly categorizes smoke plumes, garbage burning, and road dust using vision models.' : 'विजन मॉडल का उपयोग करके तुरंत कचरा जलाने, निर्माण धूल और धुएं के गुबार को वर्गीकृत करता है।',
      icon: Camera,
    },
    {
      title: language === 'EN' ? 'Weather Fusion' : 'मौसम एकीकरण',
      description: language === 'EN' ? 'Integrates localized wind vectoring, relative humidity, and solar index data.' : 'स्थानीयकृत हवा के प्रवाह, सापेक्ष आर्द्रता और सौर सूचकांक डेटा को एकीकृत करता है।',
      icon: CloudSun,
    },
    {
      title: language === 'EN' ? 'Satellite Validation' : 'उपग्रह सत्यापन',
      description: language === 'EN' ? 'Cross-references citizen uploads against Sentinel and INSAT thermal bands.' : 'प्रदूषण रिपोर्ट को सेंटिनल और इनसैट थर्मल बैंड के साथ क्रॉस-सत्यापित करता है।',
      icon: Orbit,
    },
    {
      title: language === 'EN' ? 'Live Forecast' : 'लाइव पूर्वानुमान',
      description: language === 'EN' ? 'Calculates upcoming pollution movements using historical and atmospheric inputs.' : 'ऐतिहासिक और वायुमंडलीय इनपुट का उपयोग करके आगामी प्रदूषण गतिविधियों की गणना करता है।',
      icon: CalendarClock,
    },
    {
      title: language === 'EN' ? 'Real-time Notifications' : 'त्वरित सूचनाएं',
      description: language === 'EN' ? 'Notifies citizens and nearby facilities when safe particulate levels are breached.' : 'सुरक्षित पार्टिकुलेट स्तर का उल्लंघन होने पर नागरिकों और आसपास के क्षेत्रों को सूचित करता है।',
      icon: BellRing,
    },
    {
      title: language === 'EN' ? 'Municipal Task Queue' : 'नगरपालिका कार्य कतार',
      description: language === 'EN' ? 'Autogenerates action orders and triggers field inspections for local ward officers.' : 'कार्य आदेश स्वचालित रूप से उत्पन्न करता है और वार्ड अधिकारियों के लिए निरीक्षण ट्रिगर करता।',
      icon: ListTodo,
    }
  ];

  return (
    <section id="about" className="w-full py-16 bg-white px-4 md:px-8 border-b border-slate-200 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Side: Pipeline Workflow Illustration */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col justify-center h-full min-h-[480px]">
          <h3 className="text-[14px] font-extrabold uppercase text-[#15803D] tracking-wider mb-6 text-left flex items-center space-x-1.5">
            <Cpu className="w-4 h-4" />
            <span>AI Pollution Ingestion Pipeline</span>
          </h3>

          {/* Interactive Ingestion Blocks */}
          <div className="flex flex-col space-y-4 text-left relative">
            {/* Guide line down the left */}
            <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-dashed border-l border-slate-300 z-0"></div>

            {/* Block 1: Citizen Ingestion */}
            <div className="flex items-start space-x-4 bg-white p-4 rounded-xl border border-slate-150 shadow-sm relative z-10 hover:-translate-x-0.5 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <Smartphone className="w-6 h-6" />
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-[14px] font-bold text-slate-800">Citizen Ingestion</span>
                <span className="text-[12px] text-slate-500">Image upload + coordinates recorded in native app.</span>
                <span className="text-[10px] text-[#2563EB] font-bold">1.2s avg upload</span>
              </div>
            </div>

            {/* Block 2: AI Computer Vision */}
            <div className="flex items-start space-x-4 bg-white p-4 rounded-xl border border-slate-150 shadow-sm relative z-10 hover:-translate-x-0.5 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                <Cpu className="w-6 h-6 animate-pulse" />
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-[14px] font-bold text-slate-800 flex items-center space-x-1">
                  <span>AI Computer Vision Engine</span>
                </span>
                <span className="text-[12px] text-slate-500">Detects violation type and overlays particulate boundaries.</span>
                <div className="flex items-center space-x-2 text-[10px] text-emerald-600 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>94.8% Identification Match</span>
                </div>
              </div>
            </div>

            {/* Block 3: Satellite Cross-verification */}
            <div className="flex items-start space-x-4 bg-white p-4 rounded-xl border border-slate-150 shadow-sm relative z-10 hover:-translate-x-0.5 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                <Orbit className="w-6 h-6" />
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-[14px] font-bold text-slate-800">Satellite Cross-verification</span>
                <span className="text-[12px] text-slate-500">Compares localized telemetry with INSAT IR imagery.</span>
                <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded self-start mt-0.5 border border-slate-200">
                  INSAT-3DR 10.8 µm Band Match
                </span>
              </div>
            </div>

            {/* Block 4: Municipal Work Request */}
            <div className="flex items-start space-x-4 bg-white p-4 rounded-xl border border-slate-150 shadow-sm relative z-10 hover:-translate-x-0.5 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-[14px] font-bold text-slate-800">Government Action Request</span>
                <span className="text-[12px] text-slate-500">Dispatches report to ward officer's municipal queue.</span>
                <span className="text-[10px] text-[#15803D] font-bold">Automatic routing &lt; 0.8s</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Overview Copy & Feature Grid */}
        <div className="lg:col-span-7 flex flex-col space-y-8 text-left">
          <div className="space-y-4">
            <h2 className="text-[32px] md:text-[36px] font-bold text-slate-900 leading-tight tracking-tight">
              {language === 'EN' ? 'National Environmental Safeguard' : 'राष्ट्रीय पर्यावरण सुरक्षा'}
            </h2>
            <p className="text-[16px] text-slate-600 leading-relaxed">
              CleanAir is engineered as a robust, resilient digital backbone for municipalities, pollution control boards, and environmental researchers. By integrating crowdsourced alerts with advanced space-based monitoring, we remove systemic delays in identifying and resolving air violations.
            </p>
          </div>

          {/* Grid of 6 features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-150">
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex space-x-3 text-left">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[16px] font-bold text-slate-900 tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-[13.5px] text-slate-500 leading-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
