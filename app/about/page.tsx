"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { 
  GraduationCap, 
  Target, 
  Eye, 
  Award, 
  CheckCircle2,
  Users,
  BookOpen,
  Building2,
  Sparkles,
  ArrowRight,
  Quote,
  Heart,
  Star,
  TrendingUp,
  Globe,
  Shield,
  Lightbulb,
  Clock,
  Calendar,
} from "lucide-react";
import Link from "next/link";
import { memo, useRef, useState, useCallback } from "react";

// ============ Types ============
interface CoreValue {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: string;
}

interface Milestone {
  year: string;
  title: string;
  description: string;
}

interface Stat {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: string;
}

// ============ Constants ============
const CORE_VALUES: CoreValue[] = [
  { 
    icon: <Heart size={24} />,
    title: "নৈতিক শিক্ষা", 
    desc: "ইসলামী মূল্যবোধ ও সঠিক নৈতিকতার ভিত্তিতে চরিত্র গঠন।",
    color: "text-rose-600 bg-rose-50",
  },
  { 
    icon: <Lightbulb size={24} />,
    title: "আধুনিক প্রযুক্তি", 
    desc: "স্মার্ট ক্লাস ও ডিজিটাল পোর্টালে আধুনিক শিক্ষার সমন্বয়।",
    color: "text-amber-600 bg-amber-50",
  },
  { 
    icon: <Users size={24} />,
    title: "অভিজ্ঞ শিক্ষক", 
    desc: "দক্ষ ও প্রশিক্ষিত শিক্ষকমণ্ডলী দ্বারা পাঠদান পরিচালনা।",
    color: "text-blue-600 bg-blue-50",
  },
];

const MILESTONES: Milestone[] = [
  {
    year: "2001",
    title: "প্রতিষ্ঠা",
    description: "Al-Iman School & College যাত্রা শুরু করে",
  },
  {
    year: "2010",
    title: "ডিজিটাল ক্লাসরুম",
    description: "প্রথম স্মার্ট ক্লাসরুম চালু হয়",
  },
  {
    year: "2018",
    title: "অনলাইন পোর্টাল",
    description: "ডিজিটাল একাডেমিক পোর্টাল চালু",
  },
  {
    year: "2026",
    title: "পূর্ণাঙ্গ ডিজিটাল",
    description: "সম্পূর্ণ ডিজিটাল ম্যানেজমেন্ট সিস্টেম",
  },
];

const STATS: Stat[] = [
  {
    icon: <Users size={20} />,
    value: "2000+",
    label: "শিক্ষার্থী",
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    icon: <BookOpen size={20} />,
    value: "50+",
    label: "শিক্ষক",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: <Award size={20} />,
    value: "100%",
    label: "পাস রেট",
    color: "text-amber-600 bg-amber-50",
  },
  {
    icon: <Building2 size={20} />,
    value: "25+",
    label: "বছরের অভিজ্ঞতা",
    color: "text-purple-600 bg-purple-50",
  },
];

// ============ Sub-Components ============
const ValueCard = memo(({ value, index }: { value: CoreValue; index: number }) => {
  const reduceMotion = useReducedMotion();
  
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative p-6 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 transition-all duration-300 hover:shadow-lg"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent to-transparent group-hover:from-emerald-50/50 transition-all duration-500" />
      
      <div className="relative space-y-3">
        <motion.div
          whileHover={reduceMotion ? {} : { scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className={`h-12 w-12 rounded-2xl flex items-center justify-center ${value.color}`}
        >
          {value.icon}
        </motion.div>
        <h3 className="font-bold text-lg text-gray-800">{value.title}</h3>
        <p className="text-xs text-gray-600 leading-relaxed">{value.desc}</p>
      </div>
    </motion.div>
  );
});

ValueCard.displayName = "ValueCard";

const TimelineItem = memo(({ milestone, index }: { milestone: Milestone; index: number }) => {
  const reduceMotion = useReducedMotion();
  const isEven = index % 2 === 0;
  
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: isEven ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center gap-4 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className="flex-1 text-right">
        {isEven && (
          <div className="space-y-1">
            <p className="text-sm font-bold text-emerald-600">{milestone.year}</p>
            <h4 className="font-bold text-gray-800">{milestone.title}</h4>
            <p className="text-xs text-gray-600">{milestone.description}</p>
          </div>
        )}
      </div>
      
      <div className="relative flex items-center justify-center">
        <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
      </div>
      
      <div className="flex-1">
        {!isEven && (
          <div className="space-y-1">
            <p className="text-sm font-bold text-emerald-600">{milestone.year}</p>
            <h4 className="font-bold text-gray-800">{milestone.title}</h4>
            <p className="text-xs text-gray-600">{milestone.description}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
});

TimelineItem.displayName = "TimelineItem";

const StatCard = memo(({ stat, index }: { stat: Stat; index: number }) => {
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

// ============ Main Component ============
export default function AboutPage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-gray-900 pt-28 pb-16 px-4 relative">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-transparent to-transparent pointer-events-none" />
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />
      
      <div className="relative max-w-[1200px] mx-auto space-y-16">
        
        {/* Header */}
        <section className="text-center space-y-6 max-w-3xl mx-auto py-12">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200"
          >
            <GraduationCap size={16} />
            <span>About Our Institution</span>
          </motion.div>
          
          <motion.h1
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-space text-4xl md:text-6xl font-bold text-gray-900"
          >
            Al-Iman School & College
          </motion.h1>
          
          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-gray-600 text-sm md:text-lg leading-relaxed"
          >
            জ্ঞান, ঈমান ও শ্রেষ্ঠত্বের মূলনীতি নিয়ে আমরা শিক্ষার্থীদের মেধা ও মূল্যবোধের সমন্বিত বিকাশে প্রতিশ্রুতিবদ্ধ।
          </motion.p>
        </section>

        {/* Stats Section */}
        <motion.section
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {STATS.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </motion.section>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group relative bg-white p-8 rounded-3xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-4">
              <motion.div
                whileHover={reduceMotion ? {} : { scale: 1.1, rotate: 5 }}
                className="h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center"
              >
                <Eye size={24} />
              </motion.div>
              <h2 className="font-space text-2xl font-bold">Our Vision</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                একবিংশ শতাব্দীর চ্যালেঞ্জ মোকাবেলায় সক্ষম, প্রযুক্তি-বান্ধব এবং নৈতিক ও ইসলামী আদর্শে বলীয়ান সুনাগরিক গড়ে তোলা।
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group relative bg-white p-8 rounded-3xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-50 rounded-br-full opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-4">
              <motion.div
                whileHover={reduceMotion ? {} : { scale: 1.1, rotate: -5 }}
                className="h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center"
              >
                <Target size={24} />
              </motion.div>
              <h2 className="font-space text-2xl font-bold">Our Mission</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                উন্নত পাঠ্যক্রম, আধুনিক সুযোগ-সুবিধা এবং দক্ষ শিক্ষক দ্বারা মানসম্মত শিক্ষা নিশ্চিত করা যা প্রতিটি শিক্ষার্থীর শারীরিক ও মানসিক বিকাশ ঘটায়।
              </p>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <section className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-xl space-y-8">
          <div className="text-center space-y-2">
            <motion.h2
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-space text-2xl md:text-3xl font-bold"
            >
              Why Choose Us?
            </motion.h2>
            <p className="text-slate-500 text-sm">আমাদের প্রতিষ্ঠানের মূল বৈশিষ্ট্যসমূহ</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CORE_VALUES.map((value, idx) => (
              <ValueCard key={idx} value={value} index={idx} />
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-space text-2xl md:text-3xl font-bold">Our Journey</h2>
            <p className="text-slate-500 text-sm">প্রতিষ্ঠানের গুরুত্বপূর্ণ মাইলফলক</p>
          </div>
          
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200" />
            <div className="space-y-12">
              {MILESTONES.map((milestone, index) => (
                <TimelineItem key={index} milestone={milestone} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Principal's Message */}
        <motion.section
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-emerald-950 to-emerald-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl" />
          <div className="relative space-y-6">
            <Quote size={48} className="text-emerald-400/50" />
            <p className="text-lg md:text-xl leading-relaxed text-emerald-100/90">
              আমাদের লক্ষ্য শুধু ভালো ফলাফল নয়, বরং এমন শিক্ষার্থী তৈরি করা যারা হবে আগামী দিনের যোগ্য নেতৃত্ব। শিক্ষা ও মূল্যবোধের সমন্বয়ে আমরা প্রতিটি শিক্ষার্থীর পূর্ণ বিকাশে বিশ্বাসী।
            </p>
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <GraduationCap size={28} className="text-emerald-400" />
              </div>
              <div>
                <p className="font-bold">প্রধান শিক্ষক</p>
                <p className="text-sm text-emerald-400">Al-Iman School & College</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center py-12"
        >
          <h2 className="font-space text-2xl md:text-3xl font-bold mb-4">
            আমাদের সাথে যুক্ত হন
          </h2>
          <p className="text-gray-600 mb-8">আপনার সন্তানের উজ্জ্বল ভবিষ্যতের জন্য আজই যোগাযোগ করুন</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admission"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-lg"
            >
              Apply for Admission
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 font-bold px-8 py-4 rounded-xl border border-gray-200 transition-all hover:scale-105 hover:border-gray-300"
            >
              Contact Us
            </Link>
          </div>
        </motion.section>

      </div>
    </div>
  );
}