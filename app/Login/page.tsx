"use client";

import { useState, useCallback, memo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  LogIn, 
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Shield,
  Building2,
  GraduationCap,
  Sparkles,
  Loader2,
  Fingerprint,
  Smartphone,
} from "lucide-react";

// ============ Types ============
interface LoginFormData {
  email: string;
  password: string;
  remember: boolean;
}

interface FormErrors {
  email?: string;
  password?: string;
}

// ============ Constants ============
const INPUT_STYLES = {
  base: "w-full pl-11 pr-4 py-3.5 rounded-xl border transition-all duration-300 text-sm focus:outline-none focus:ring-2",
  normal: "border-gray-200 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white hover:border-gray-300",
  error: "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/50",
};

const SPRING_CONFIG = {
  damping: 20,
  stiffness: 200,
  mass: 0.5,
};

// ============ Sub-Components ============
const PasswordStrengthIndicator = memo(({ password }: { password: string }) => {
  const strength = (() => {
    if (!password) return { score: 0, label: "", color: "" };
    
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    const labels = ["", "Weak", "Fair", "Good", "Strong"];
    const colors = ["", "bg-red-500", "bg-amber-500", "bg-emerald-500", "bg-emerald-600"];
    
    return { score, label: labels[score], color: colors[score] };
  })();

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((index) => (
          <div
            key={index}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              index <= strength.score ? strength.color : "bg-gray-200"
            }`}
          />
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-1">{strength.label}</p>
    </div>
  );
});

PasswordStrengthIndicator.displayName = "PasswordStrengthIndicator";

// ============ Main Component ============
export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    remember: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [activeInput, setActiveInput] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }
  }, [errors]);

  const validateForm = useCallback(() => {
    const newErrors: FormErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    
    return newErrors;
  }, [formData]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSuccess(true);
      console.log("Login submitted:", formData);
      
      setTimeout(() => {
        setIsSuccess(false);
      }, 2000);
    } catch (error) {
      console.error("Login error:", error);
      setErrors({ email: "Invalid credentials. Please try again." });
    } finally {
      setIsLoading(false);
    }
  }, [formData, validateForm]);

  const handleQuickLogin = useCallback((method: string) => {
    console.log(`Quick login with ${method}`);
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#FAFAF9] px-4 py-12 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-transparent to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />

      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200/80 overflow-hidden">
          {/* Header Section */}
          <div className="relative p-8 pb-6 bg-gradient-to-br from-emerald-950 to-emerald-900 text-white">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl" />
            <div className="relative">
              <motion.div
                initial={reduceMotion ? { scale: 1 } : { scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", ...SPRING_CONFIG }}
                className="h-14 w-14 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mb-4 border border-emerald-500/30"
              >
                <LogIn size={28} />
              </motion.div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Welcome Back
              </h1>
              <p className="text-emerald-100/70 text-sm mt-1">
                Please enter your details to sign in to your account
              </p>
            </div>
          </div>

          {/* Form Section */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-emerald-50 flex items-center justify-center"
                  >
                    <CheckCircle2 size={48} className="text-emerald-500" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Login Successful!</h3>
                  <p className="text-gray-600 text-sm">Redirecting to dashboard...</p>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 1 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.08,
                      },
                    },
                  }}
                  className="space-y-5"
                >
                  {/* Email Input */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                  >
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail 
                        className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                          activeInput === 'email' ? 'text-emerald-500' : 'text-gray-400'
                        }`} 
                        size={18} 
                      />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => setActiveInput('email')}
                        onBlur={() => setActiveInput(null)}
                        placeholder="name@example.com"
                        className={`${INPUT_STYLES.base} ${errors.email ? INPUT_STYLES.error : INPUT_STYLES.normal}`}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                    </div>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        id="email-error"
                        className="mt-2 text-sm text-red-600 flex items-center gap-1"
                      >
                        <AlertCircle size={14} />
                        {errors.email}
                      </motion.p>
                    )}
                  </motion.div>

                  {/* Password Input */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Password
                      </label>
                      <Link
                        href="/forgot-password"
                        className="text-xs text-emerald-600 hover:text-emerald-700 font-medium transition-colors hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock 
                        className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                          activeInput === 'password' ? 'text-emerald-500' : 'text-gray-400'
                        }`} 
                        size={18} 
                      />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        required
                        value={formData.password}
                        onChange={handleInputChange}
                        onFocus={() => setActiveInput('password')}
                        onBlur={() => setActiveInput(null)}
                        placeholder="••••••••"
                        className={`${INPUT_STYLES.base} ${errors.password ? INPUT_STYLES.error : INPUT_STYLES.normal} pr-12`}
                        aria-invalid={!!errors.password}
                        aria-describedby={errors.password ? "password-error" : undefined}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password ? (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        id="password-error"
                        className="mt-2 text-sm text-red-600 flex items-center gap-1"
                      >
                        <AlertCircle size={14} />
                        {errors.password}
                      </motion.p>
                    ) : (
                      <PasswordStrengthIndicator password={formData.password} />
                    )}
                  </motion.div>

                  {/* Remember Me */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    className="flex items-center justify-between"
                  >
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        name="remember"
                        checked={formData.remember}
                        onChange={handleInputChange}
                        className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4 transition-colors cursor-pointer"
                      />
                      <span className="text-xs text-gray-600 group-hover:text-gray-700 transition-colors">
                        Remember me for 30 days
                      </span>
                    </label>
                    <Shield className="text-gray-300" size={16} />
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={reduceMotion ? {} : { scale: 1.02 }}
                    whileTap={reduceMotion ? {} : { scale: 0.98 }}
                    className={`w-full font-semibold py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2 ${
                      isLoading 
                        ? "bg-emerald-400 cursor-not-allowed" 
                        : "bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30"
                    } text-white`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        Sign In
                        <ArrowRight size={16} />
                      </>
                    )}
                  </motion.button>

                  {/* Divider */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0 },
                      visible: { opacity: 1 },
                    }}
                    className="relative my-6"
                  >
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="px-3 bg-white text-gray-500">or continue with</span>
                    </div>
                  </motion.div>

                  {/* Quick Login Options */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    className="grid grid-cols-2 gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => handleQuickLogin('fingerprint')}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all text-sm font-medium text-gray-700"
                    >
                      <Fingerprint size={16} className="text-emerald-500" />
                      Biometric
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickLogin('phone')}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all text-sm font-medium text-gray-700"
                    >
                      <Smartphone size={16} className="text-purple-500" />
                      Phone
                    </button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Section */}
          <div className="px-8 py-4 bg-gray-50/50 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">
                Don&apos;t have an account?{" "}
                <Link href="/register" className="text-emerald-600 font-semibold hover:underline">
                  Create an account
                </Link>
              </p>
              <GraduationCap className="text-gray-300" size={20} />
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex items-center justify-center gap-6 text-xs text-gray-400"
        >
          <span className="flex items-center gap-1">
            <Shield size={12} className="text-emerald-500" />
            256-bit SSL
          </span>
          <span className="flex items-center gap-1">
            <Building2 size={12} className="text-emerald-500" />
            Trusted by 2000+ families
          </span>
          <span className="flex items-center gap-1">
            <Sparkles size={12} className="text-emerald-500" />
            ISO Certified
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}