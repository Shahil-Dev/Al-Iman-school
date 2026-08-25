"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { 
  Wallet, 
  CreditCard, 
  ShieldCheck, 
  BarChart3, 
  Users, 
  Building,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Banknote,
  Activity,
  Landmark,
} from "lucide-react";
import { useState, useCallback, useMemo, memo, useRef, useEffect } from "react";

// ============ Types ============
interface Feature {
  id: number;
  icon: React.ReactNode;
  title: string;
  desc: string;
  action?: string;
  status?: "active" | "pending" | "inactive";
  stats?: {
    value: string;
    label: string;
    trend?: "up" | "down";
  };
}

interface FinancialMetric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  trend?: "up" | "down";
  color?: string;
}

// ============ Constants ============
const FEATURES: Feature[] = [
  {
    id: 1,
    icon: <CreditCard className="text-emerald-400" size={24} />,
    title: "Online Tuition Fee Payment",
    desc: "অভিভাবকরা বিকাশ, নগদ বা কার্ডের মাধ্যমে সহজেই মাসের বেতন পরিশোধ করতে পারবেন।",
    action: "Pay Now",
    status: "active",
    stats: {
      value: "98%",
      label: "Collection Rate",
      trend: "up",
    },
  },
  {
    id: 2,
    icon: <BarChart3 className="text-emerald-400" size={24} />,
    title: "Financial Reports & Accounts",
    desc: "স্কুলের আয়-ব্যায় এবং বেতন সংগ্রহের রিয়েল-টাইম রিপোর্ট ড্যাশবোর্ডে সংরক্ষিত থাকবে।",
    action: "View Reports",
    status: "active",
    stats: {
      value: "24/7",
      label: "Real-time Updates",
    },
  },
  {
    id: 3,
    icon: <Wallet className="text-emerald-400" size={24} />,
    title: "Digital Receipt Generation",
    desc: "যেকোনো ফি প্রদানের সাথে সাথে অটোমেটিক ডিজিটাল মানি রিসিট তৈরি হবে।",
    action: "Generate Receipt",
    status: "active",
    stats: {
      value: "Instant",
      label: "Auto-generated",
    },
  },
  {
    id: 4,
    icon: <Users className="text-emerald-400" size={24} />,
    title: "Payroll & Teacher Salary",
    desc: "শিক্ষক ও কর্মচারীদের মাসিক বেতন ম্যানেজমেন্ট অটোমেটিকভাবে সম্পন্ন করা যাবে।",
    action: "Manage Payroll",
    status: "active",
    stats: {
      value: "100%",
      label: "On-time Payment",
      trend: "up",
    },
  },
];

const FINANCIAL_METRICS: FinancialMetric[] = [
  {
    label: "Total Collected",
    value: 2850000,
    prefix: "৳",
    trend: "up",
    color: "emerald",
  },
  {
    label: "Pending Fees",
    value: 150000,
    prefix: "৳",
    trend: "down",
    color: "amber",
  },
  {
    label: "Active Students",
    value: 2150,
    suffix: "+",
    trend: "up",
    color: "blue",
  },
  {
    label: "Teachers Paid",
    value: 98,
    suffix: "%",
    trend: "up",
    color: "purple",
  },
];

// ============ Sub-Components ============
const AnimatedNumber = memo(({ 
  value, 
  prefix, 
  suffix,
  className 
}: { 
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView || reduceMotion) {
      setDisplayValue(value);
      return;
    }

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(increment * currentStep));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value, reduceMotion]);

  const formatValue = (val: number) => {
    return val.toLocaleString();
  };

  return (
    <span ref={ref} className={className}>
      {prefix}{formatValue(displayValue)}{suffix}
    </span>
  );
});

AnimatedNumber.displayName = "AnimatedNumber";

const MetricCard = memo(({ 
  metric, 
  index 
}: { 
  metric: FinancialMetric;
  index: number;
}) => {
  const colorMap: Record<string, string> = {
    emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30",
    amber: "from-amber-500/20 to-amber-500/5 border-amber-500/30",
    blue: "from-blue-500/20 to-blue-500/5 border-blue-500/30",
    purple: "from-purple-500/20 to-purple-500/5 border-purple-500/30",
  };

  const iconMap: Record<string, React.ReactNode> = {
    emerald: <Banknote className="text-emerald-400" size={20} />,
    amber: <AlertCircle className="text-amber-400" size={20} />,
    blue: <Users className="text-blue-400" size={20} />,
    purple: <CheckCircle2 className="text-purple-400" size={20} />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.1,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={`relative p-5 rounded-2xl bg-gradient-to-br ${colorMap[metric.color || "emerald"]} border backdrop-blur-sm`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm text-gray-300">{metric.label}</span>
        {iconMap[metric.color || "emerald"]}
      </div>
      <div className="flex items-end justify-between">
        <AnimatedNumber
          value={metric.value}
          prefix={metric.prefix}
          suffix={metric.suffix}
          className="text-2xl font-bold text-white"
        />
        {metric.trend && (
          <span className={`flex items-center gap-1 text-xs font-semibold ${
            metric.trend === "up" ? "text-emerald-400" : "text-amber-400"
          }`}>
            {metric.trend === "up" ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {metric.trend === "up" ? "+12%" : "-8%"}
          </span>
        )}
      </div>
    </motion.div>
  );
});

MetricCard.displayName = "MetricCard";

const FeatureCard = memo(({ 
  feature, 
  index 
}: { 
  feature: Feature;
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        delay: index * 0.1,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-emerald-900/30 border border-emerald-800/50 rounded-3xl p-6 transition-all duration-300 hover:bg-emerald-900/50 hover:border-emerald-500/40"
    >
      {/* Subtle glow effect on hover */}
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
      
      <div className="relative">
        {/* Icon and Status */}
        <div className="flex items-start justify-between mb-4">
          <motion.div
            whileHover={reduceMotion ? {} : { scale: 1.05, rotate: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="p-3 bg-emerald-950/80 rounded-2xl border border-emerald-800/50 w-fit"
          >
            {feature.icon}
          </motion.div>
          
          {feature.status && (
            <span className="flex items-center gap-1.5 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 font-medium">Active</span>
            </span>
          )}
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
          {feature.title}
        </h3>
        <p className="text-emerald-100/60 text-sm leading-relaxed mb-4">
          {feature.desc}
        </p>

        {/* Stats */}
        {feature.stats && (
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-emerald-800/50" />
            <div className="text-center">
              <p className="text-xl font-bold text-emerald-400">{feature.stats.value}</p>
              <p className="text-[10px] text-emerald-100/50 uppercase tracking-wider">{feature.stats.label}</p>
            </div>
            <div className="flex-1 h-px bg-emerald-800/50" />
          </div>
        )}

        {/* Action Button */}
        {feature.action && (
          <motion.button
            whileHover={reduceMotion ? {} : { x: 3 }}
            whileTap={reduceMotion ? {} : { scale: 0.98 }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            {feature.action}
            <ChevronRight size={16} className={isHovered ? "translate-x-1 transition-transform" : "transition-transform"} />
          </motion.button>
        )}
      </div>
    </motion.article>
  );
});

FeatureCard.displayName = "FeatureCard";

// ============ Main Component ============
export default function FinanceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative py-20 lg:py-28 bg-[#0A1A14] text-white px-6 overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-[#0A1A14] to-emerald-950/50" />
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.span
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 text-emerald-400 font-semibold text-sm uppercase tracking-wider bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20"
          >
            <Landmark size={16} />
            Smart School Economics & Accounts
          </motion.span>
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mt-6 leading-tight text-white">
            Integrated Financial & Management System
          </h2>
          
          <p className="text-emerald-100/70 mt-6 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            স্কুলের অ্যাকাডেমিক এবং ফাইন্যান্সিয়াল কার্যক্রম এক পোর্টালে ডিজিটালভাবে পরিচালনার সুবিধা।
          </p>
        </motion.div>

        {/* Financial Metrics */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {FINANCIAL_METRICS.map((metric, index) => (
            <MetricCard key={index} metric={metric} index={index} />
          ))}
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        {/* Bottom Info Bar */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-12 p-4 rounded-2xl bg-emerald-900/30 border border-emerald-800/40 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-emerald-400" size={20} />
            <p className="text-sm text-emerald-100/70">
              All transactions are secured with 256-bit encryption
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-emerald-400">
            <Activity size={16} />
            <span>System Online</span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}