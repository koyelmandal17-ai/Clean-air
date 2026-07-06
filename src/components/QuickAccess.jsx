import React from 'react';
import {
  Map,
  LayoutDashboard,
  Flame,
  ClipboardList,
  TrendingUp,
  Building2,
  BarChart3,
  KeyRound,
  ArrowRight
} from 'lucide-react';

export default function QuickAccess({ onReportClick, language }) {

  const services = [
    {
      title: language === 'EN' ? 'Live Pollution Map' : 'लाइव प्रदूषण नक्शा',
      description: language === 'EN' ? 'Track real-time localized particulate spikes and AQI readings on a digital map.' : 'डिजिटल मानचित्र पर वास्तविक समय में स्थानीयकृत पार्टिकुलेट स्पाइक्स और एक्यूआई रीडिंग को ट्रैक करें।',
      icon: Map,
      link: '#map',
      color: 'text-blue-600 bg-blue-50 border-blue-100'
    },
    {
      title: language === 'EN' ? 'Home Dashboard' : 'होम डैशबोर्ड',
      description: language === 'EN' ? 'Overview of current air quality metrics, national alerts, and active services.' : 'वर्तमान वायु गुणवत्ता मेट्रिक्स, राष्ट्रीय अलर्ट और सक्रिय सेवाओं का अवलोकन।',
      icon: LayoutDashboard,
      link: '#home',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100'
    },
    {
      title: language === 'EN' ? 'Hotspot Details' : 'हॉटस्पॉट विवरण',
      description: language === 'EN' ? 'Inspect individual active pollution locations, local causes, and dispatch logs.' : 'अलग-अलग सक्रिय प्रदूषण स्थानों, स्थानीय कारणों और डिस्पैच लॉग का निरीक्षण करें।',
      icon: Flame,
      link: '#alerts',
      color: 'text-purple-600 bg-purple-50 border-purple-100'
    },
    {
      title: language === 'EN' ? 'Citizen Reporting' : 'नागरिक रिपोर्टिंग',
      description: language === 'EN' ? 'Upload photos of open burning, dust violations, or smoke plumes for AI evaluation.' : 'एआई मूल्यांकन के लिए खुले में कचरा जलाने, धूल या धुएं के उल्लंघन की तस्वीरें अपलोड करें।',
      icon: ClipboardList,
      action: 'report',
      color: 'text-amber-600 bg-amber-50 border-amber-100'
    },
    {
      title: language === 'EN' ? 'AQI Prediction' : 'एक्यूआई पूर्वानुमान',
      description: language === 'EN' ? 'View 24-hour predictive trends generated using neural meteorological models.' : 'मौसम संबंधी तंत्रिका मॉडल का उपयोग करके उत्पन्न 24 घंटे के पूर्वानुमानित रुझान देखें।',
      icon: TrendingUp,
      link: '#prediction',
      color: 'text-indigo-600 bg-indigo-50 border-indigo-100'
    },
    {
      title: language === 'EN' ? 'Municipal Dashboard' : 'नगरपालिका डैशबोर्ड',
      description: language === 'EN' ? 'Management interface for municipal officers allocating field verification teams.' : 'फील्ड सत्यापन टीमों को आवंटित करने वाले नगरपालिका अधिकारियों के लिए प्रबंधन इंटरफ़ेस।',
      icon: Building2,
      link: '#about',
      color: 'text-rose-600 bg-rose-50 border-rose-100'
    },
    {
      title: language === 'EN' ? 'Analytics Dashboard' : 'एनालिटिक्स डैशबोर्ड',
      description: language === 'EN' ? 'Deeper query models, historical filters, regional performance, and audits.' : 'गहरे क्वेरी मॉडल, ऐतिहासिक फिल्टर, क्षेत्रीय प्रदर्शन और ऑडिट।',
      icon: BarChart3,
      link: '#analytics',
      color: 'text-cyan-600 bg-cyan-50 border-cyan-100'
    },
  ];

  return (
    <section className="w-full py-16 bg-white px-4 md:px-8 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto text-left">
        {/* Section Heading */}
        <div className="mb-10">
          <h2 className="text-[32px] md:text-[36px] font-bold text-slate-900 tracking-tight">
            {language === 'EN' ? 'Quick Access Services' : 'त्वरित पहुंच सेवाएं'}
          </h2>
          <p className="text-[16px] text-slate-500 mt-1 font-medium">
            {language === 'EN' ? 'Navigate to CleanAir modules instantly.' : 'क्लीनएयर मॉड्यूल पर तुरंत नेविगेट करें।'}
          </p>
        </div>

        {/* 7-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item, idx) => {
            const Icon = item.icon;
            const handleClick = (e) => {
              if (item.action === 'report') {
                e.preventDefault();
                onReportClick();
              }
            };

            return (
              <a
                key={idx}
                href={item.link || '#'}
                onClick={item.action === 'report' ? handleClick : undefined}
                className="group flex flex-col justify-between p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer h-full"
              >
                <div className="space-y-4">
                  {/* Icon Badge */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${item.color}`}>
                    <Icon className="w-6 h-6 stroke-[1.8]" />
                  </div>

                  {/* Title & Info */}
                  <div className="space-y-1">
                    <h3 className="text-[18px] md:text-[20px] font-semibold text-slate-900 tracking-tight group-hover:text-[#15803D] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-slate-500 leading-normal line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Arrow Action Indicator */}
                <div className="flex items-center space-x-1.5 text-[14px] font-semibold text-[#2563EB] group-hover:text-[#1d4ed8] mt-6 pt-3 border-t border-slate-50">
                  <span>{language === 'EN' ? 'Open Module' : 'मॉड्यूल खोलें'}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
