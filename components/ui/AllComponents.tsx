"use client";

import Link from "next/link";
import { motion, useReducedMotion, useInView } from "framer-motion";
import {
  UserPlus,
  CalendarCheck,
  Award,
  Wallet,
  ArrowRight,
  CheckCircle2,
  FileText,
  Clock,
  TrendingUp,
  ShieldCheck,
  GraduationCap,
  Users,
  BookOpen,
  Building2,
  Sparkles,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Activity,
  BarChart3,
} from "lucide-react";
import { useState, useCallback, memo, useRef, useEffect } from "react";

// ============ Types ============
interface QuickStat {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: string;
}

interface FeatureSection {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  linkText: string;
  color: string;
  bgColor: string;
  features: string[];
  status?: string;
  statusColor?: string;
}

// ============ Constants ============
const QUICK_STATS: QuickStat[] = [
  {
    icon: <Users size={20} />,
    value: "2000+",
    label: "Students",
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    icon: <GraduationCap size={20} />,
    value: "50+",
    label: "Faculty",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: <BookOpen size={20} />,
    value: "25+",
    label: "Years",
    color: "text-purple-600 bg-purple-50",
  },
  {
    icon: <Award size={20} />,
    value: "100%",
    label: "Pass Rate",
    color: "text-amber-600 bg-amber-50",
  },
];

const FEATURE_SECTIONS: FeatureSection[] = [
  {
    id: "admission",
    icon: <UserPlus size={24} />,
    title: "Online Admission 2026",
    description: "নতুন শিক্ষাবর্ষের ভর্তি কার্যক্রম শুরু হয়েছে। ঘরে বসেই খুব সহজে এবং নিরাপদে আপনার সন্তানের অনলাইন আবেদন ফরম পূরণ করুন।",
    link: "/admission",
    linkText: "Apply Now",
    color: "text-emerald-600 bg-emerald-600 hover:bg-emerald-700",
    bgColor: "bg-emerald-50/60 border-emerald-100",
    features: [
      "সহজ অনলাইন ফর্ম পূরণ",
      "আবেদন ফি জমার অনলাইন সুবিধা",
      "তাৎক্ষণিক এডমিট কার্ড ডাউনলোড",
    ],
    status: "Active Now",
    statusColor: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "leave-application",
    icon: <CalendarCheck size={24} />,
    title: "Student Leave Portal",
    description: "ক্লাসে অনুপস্থিতির আগে বা পরে পোর্টালে ছুটির কারণ উল্লেখ করে অনলাইন আবেদন জমা দিন। শিক্ষকরা যাচাই করে অনুমোদন প্রদান করবেন।",
    link: "/leave",
    linkText: "Submit Leave Request",
    color: "text-amber-600 bg-amber-600 hover:bg-amber-700",
    bgColor: "bg-amber-50/60 border-amber-100",
    features: [
      "২৪ ঘণ্টার মধ্যে নোটিফিকেশন",
      "অভিভাবক অনুমোদন সিস্টেম",
      "অনুপস্থিতির রিপোর্ট",
    ],
    status: "Processing 24h",
    statusColor: "bg-amber-100 text-amber-800",
  },
  {
    id: "routine-result",
    icon: <Award size={24} />,
    title: "Routine & Result Portal",
    description: "পরীক্ষার সময়সূচি, ক্লাস রুটিন এবং টার্ম টেস্ট বা বার্ষিক পরীক্ষার ফলাফল এখন খুব সহজেই রোল ও আইডি দিয়ে চেক করতে পারবেন।",
    link: "/academic-portal",
    linkText: "Check Result & Routine",
    color: "text-blue-600 bg-blue-600 hover:bg-blue-700",
    bgColor: "bg-blue-50/60 border-blue-100",
    features: [
      "ক্লাস ও এক্সাম রুটিন পিডিএফ",
      "অনলাইন রেজাল্ট ও মার্কশিট",
      "পারফরম্যান্স অ্যানালিটিক্স",
    ],
    status: "Live",
    statusColor: "bg-blue-100 text-blue-800",
  },
  {
    id: "finance",
    icon: <Wallet size={24} />,
    title: "Financial & Fee Management",
    description: "টিউশন ফি, পরীক্ষার ফি ও অন্যান্য চার্জ অনলাইনে জমা দিন। অভিভাবকগণ তাদের বকেয়া ও পেমেন্ট হিস্ট্রি এক ক্লিকেই দেখতে পারবেন।",
    link: "/finance",
    linkText: "Pay Fees & Overview",
    color: "text-purple-600 bg-purple-600 hover:bg-purple-700",
    bgColor: "bg-purple-50/60 border-purple-100",
    features: [
      "নিরাপদ অনলাইন পেমেন্ট",
      "পেমেন্ট হিস্টোরি",
      "অটো রিসিট জেনারেশন",
    ],
    status: "Secure",
    statusColor: "bg-purple-100 text-purple-800",
  },
];

// ============ Sub-Components ============
const StatCard = memo(({ stat, index }: { stat: QuickStat; index: number }) => {
  const reduceMotion = useReducedMotion();
  
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 transition-all hover:shadow-md"
    >
      <div className={`p-2.5 rounded-xl ${stat.color}`}>
        {stat.icon}
      </div>
      <div>
        <p className="text-xl font-bold text-gray-900">{stat.value}</p>
        <p className="text-xs text-gray-500">{stat.label}</p>
      </div>
    </motion.div>
  );
});

StatCard.displayName = "StatCard";

const FeatureCard = memo(({ section, index }: { section: FeatureSection; index: number }) => {
  const reduceMotion = useReducedMotion();
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white rounded-3xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      {/* Decorative gradient */}
      <div className={`absolute top-0 right-0 w-40 h-40 ${section.bgColor} rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity`} />
      
      <div className="relative p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center">
        {/* Content Side */}
        <div className={`space-y-4 ${isEven ? '' : 'md:order-2'}`}>
          <div className={`h-12 w-12 rounded-2xl ${section.bgColor} ${section.color} flex items-center justify-center`}>
            {section.icon}
          </div>
          
          <h2 className="font-space text-2xl md:text-3xl font-bold text-gray-900">
            {section.title}
          </h2>
          
          <p className="text-gray-600 text-sm leading-relaxed">
            {section.description}
          </p>
          
          <ul className="space-y-2 text-xs md:text-sm text-gray-700">
            {section.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle2 size={16} className={section.color} />
                {feature}
              </li>
            ))}
          </ul>
          
          <div className="pt-2 flex items-center gap-3">
            <Link
              href={section.link}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl ${section.color} text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg hover:scale-105`}
            >
              {section.linkText}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              href={`${section.link}/learn-more`}
              className="text-sm font-medium text-gray-500 hover:text-gray-700 flex items-center gap-1"
            >
              Learn More
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>
        
        {/* Info Side */}
        <div className={`${section.bgColor} rounded-2xl p-6 border flex flex-col justify-between h-full space-y-4 ${isEven ? '' : 'md:order-1'}`}>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold uppercase tracking-wider ${section.color}`}>
                {section.id.replace('-', ' ')}
              </span>
              {section.status && (
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${section.statusColor}`}>
                  {section.status}
                </span>
              )}
            </div>
            
            <h3 className="text-lg font-bold text-gray-800">
              {section.id === 'admission' && 'ভর্তি সংক্রান্ত যেকোনো তথ্যে যোগাযোগ করুন'}
              {section.id === 'leave-application' && 'ছুটির আবেদন সংক্রান্ত নির্দেশাবলী'}
              {section.id === 'routine-result' && 'অনলাইন মার্কশিট ভিউয়ার'}
              {section.id === 'finance' && 'স্বচ্ছ হিসাব ও ফি হিস্টোরি'}
            </h3>
            
            <p className="text-xs text-gray-600">
              {section.id === 'admission' && 'আমাদের এডমিশন টিম সার্বক্ষণিক সহায়তা করতে প্রস্তুত।'}
              {section.id === 'leave-application' && 'অসুস্থতা বা জরুরি প্রয়োজনে অভিভাবকগণ সহজেই পোর্টালে ছুটির ফরম পূরণ করতে পারেন।'}
              {section.id === 'routine-result' && 'রেজাল্ট পাবলিশ হওয়া মাত্রই শিক্ষার্থীরা তাদের আইডি দিয়ে ফলাফল দেখে নিতে পারবে।'}
              {section.id === 'finance' && 'সকল প্রকার পে পেমেন্ট রসিদ এবং পেমেন্ট হিস্টোরি পোর্টালে সংরক্ষিত থাকে।'}
            </p>
          </div>
          
          <div className="p-4 bg-white rounded-xl border shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              {section.id === 'admission' && <Phone className={section.color} size={20} />}
              {section.id === 'leave-application' && <Clock className={section.color} size={20} />}
              {section.id === 'routine-result' && <TrendingUp className={section.color} size={20} />}
              {section.id === 'finance' && <ShieldCheck className={section.color} size={20} />}
              
              <div>
                {section.id === 'admission' && (
                  <>
                    <p className="text-xs text-gray-500">Helpline Number</p>
                    <p className="text-sm font-bold text-gray-800">+880 1234-567890</p>
                  </>
                )}
                {section.id === 'leave-application' && (
                  <>
                    <p className="text-xs text-gray-500">Processing Time</p>
                    <p className="text-sm font-bold text-gray-800">২৪ ঘণ্টার মধ্যে</p>
                  </>
                )}
                {section.id === 'routine-result' && (
                  <>
                    <p className="text-xs text-gray-500">Live Status</p>
                    <p className="text-sm font-bold text-gray-800">সিস্টেম সক্রিয়</p>
                  </>
                )}
                {section.id === 'finance' && (
                  <>
                    <p className="text-xs text-gray-500">Security Standard</p>
                    <p className="text-sm font-bold text-gray-800">নিরাপদ পেমেন্ট</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
});

FeatureCard.displayName = "FeatureCard";

// ============ Main Component ============
export default function HomePage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-gray-900 pt-28 pb-16 relative">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-transparent to-transparent pointer-events-none" />
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />
      
      <div className="relative max-w-[1200px] mx-auto px-4 space-y-20">
        
        {/* Hero Banner Section */}
        <section className="text-center space-y-6 max-w-4xl mx-auto py-12">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200"
          >
            <Sparkles size={14} className="animate-pulse" />
            <span>Welcome to Al-Iman School & College</span>
          </motion.div>
          
          <motion.h1
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-space text-4xl md:text-6xl font-bold tracking-tight text-gray-900 leading-tight"
          >
            Smart Academic & Management Portals
          </motion.h1>
          
          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-gray-600 text-sm md:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            সহজেই অনলাইন ভর্তি, ছুটির আবেদন, পরীক্ষার ফলাফল এবং প্রতিষ্ঠানের আর্থিক লেনদেনের তথ্য এক জায়গায় পান।
          </motion.p>
        </section>

        {/* Quick Stats */}
        <motion.section
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {QUICK_STATS.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </motion.section>

        {/* Feature Sections */}
        <div className="space-y-12">
          {FEATURE_SECTIONS.map((section, index) => (
            <FeatureCard key={section.id} section={section} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.section
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center py-12"
        >
          <div className="bg-gradient-to-br from-emerald-950 to-emerald-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="font-space text-2xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-emerald-100/80 text-sm md:text-base mb-8 max-w-xl mx-auto">
                আমাদের ডিজিটাল পোর্টালের মাধ্যমে সহজেই সকল কার্যক্রম সম্পন্ন করুন
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/admission"
                  className="inline-flex items-center justify-center gap-2 bg-white text-emerald-900 font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-lg"
                >
                  <UserPlus size={18} />
                  Apply Now
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600/50 text-white font-bold px-8 py-4 rounded-xl backdrop-blur-sm border border-emerald-500/30 transition-all hover:scale-105"
                >
                  <Phone size={18} />
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
}