import React, { useState } from 'react';
import { Mail, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';

export default function CallToAction({ onReportClick, onToastAdd, language }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    onToastAdd(
      language === 'EN' ? 'Newsletter Subscription Active!' : 'समाचार पत्र की सदस्यता सक्रिय!',
      language === 'EN' ? `We will send air quality advisories to ${email}` : `हम ${email} पर वायु गुणवत्ता सलाह भेजेंगे`
    );
    setEmail('');
  };

  return (
    <section className="w-full py-16 bg-[#F8FAFC] px-4 md:px-8 border-b border-slate-200 max-w-[1440px] mx-auto">
      <div className="bg-gradient-to-br from-[#15803D] to-[#166534] rounded-2xl shadow-xl p-8 md:p-12 text-white relative overflow-hidden text-center max-w-5xl mx-auto">
        
        {/* Subtle geometric circles in background */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full filter blur-xl transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full filter blur-2xl transform translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

        <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-1.5 bg-emerald-900/40 border border-emerald-500/35 px-3 py-1 rounded-full text-[12px] font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>{language === 'EN' ? 'National Citizen Mission' : 'राष्ट्रीय नागरिक मिशन'}</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            {language === 'EN' ? 'Join the Mission for Cleaner Cities' : 'स्वच्छ शहरों के मिशन में शामिल हों'}
          </h2>
          <p className="text-[15px] md:text-[16px] text-emerald-100/90 leading-relaxed font-medium">
            Receive hyperlocal air quality advisories, high-emission alerts, and community response notifications directly in your inbox.
          </p>

          {/* Newsletter Input Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2 max-w-md mx-auto pt-2">
            <div className="relative w-full">
              <Mail className="w-5 h-5 text-emerald-300 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={language === 'EN' ? 'Enter municipal email address' : 'अपना ईमेल पता दर्ज करें'}
                className="w-full bg-emerald-950/60 border border-emerald-600/60 focus:border-white focus:outline-none placeholder-emerald-300/70 text-[14px] text-white rounded-lg pl-11 pr-4 py-3 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto shrink-0 bg-white hover:bg-slate-100 text-[#15803D] font-bold text-[14px] px-6 py-3 rounded-lg shadow-sm hover:shadow transition flex items-center justify-center space-x-1.5 group cursor-pointer"
            >
              <span>{language === 'EN' ? 'Subscribe' : 'सदस्यता लें'}</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-6 border-t border-emerald-700/50 max-w-md mx-auto">
            <button
              onClick={onReportClick}
              className="text-[14px] font-bold text-white bg-emerald-900/60 border border-emerald-500/55 hover:bg-emerald-900/90 px-5 py-2.5 rounded-lg transition flex items-center justify-center space-x-2 w-full sm:w-auto"
            >
              <AlertCircle className="w-4.5 h-4.5 text-amber-400" />
              <span>{language === 'EN' ? 'Report Violation' : 'उल्लंघन की रिपोर्ट करें'}</span>
            </button>
            <a
              href="#map"
              className="text-[14px] font-bold text-slate-800 bg-white hover:bg-slate-100 px-5 py-2.5 rounded-lg transition flex items-center justify-center space-x-1.5 w-full sm:w-auto"
            >
              <span>{language === 'EN' ? 'Explore Telemetry' : 'टेलीमेट्री देखें'}</span>
              <ArrowRight className="w-4 h-4 text-slate-600" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
