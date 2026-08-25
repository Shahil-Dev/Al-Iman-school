"use client";

import { useState, useCallback, memo, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  UserPlus, 
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Shield,
  GraduationCap,
  Building2,
  Users,
  Phone,
  Loader2,
  Sparkles,
  Check,
} from "lucide-react";

// ============ Types ============
interface RegisterFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "student" | "parent" | "teacher";
  agreeToTerms: boolean;
  phone?: string;
}

interface FormErrors {
  [key: string]: string;
}

type RegistrationStep = 1 | 2 | 3;

// ============ Constants ============
const SPRING_CONFIG = {
  damping: 20,
  stiffness: 200,
  mass: 0.5,
};

const ROLE_OPTIONS = [
  { 
    value: "student", 
    label: "Student", 
    icon: <GraduationCap size={20} />,
    description: "Access academic resources",
  },
  { 
    value: "parent", 
    label: "Parent", 
    icon: <Users size={20} />,
    description: "Monitor student progress",
  },
  { 
    value: "teacher", 
    label: "Teacher", 
    icon: <Building2 size={20} />,
    description: "Manage classes & students",
  },
] as const;

// ============ Sub-Components ============
const PasswordStrengthIndicator = memo(({ password }: { password: string }) => {
  const strength = useMemo(() => {
    if (!password) return { score: 0, label: "", color: "", tips: [] as string[] };
    
    let score = 0;
    const tips: string[] = [];
    
    if (password.length >= 8) {
      score++;
    } else {
      tips.push("At least 8 characters");
    }
    
    if (/[A-Z]/.test(password)) {
      score++;
    } else {
      tips.push("Add uppercase letter");
    }
    
    if (/[0-9]/.test(password)) {
      score++;
    } else {
      tips.push("Add a number");
    }
    
    if (/[^A-Za-z0-9]/.test(password)) {
      score++;
    } else {
      tips.push("Add special character");
    }
    
    const labels = ["", "Weak", "Fair", "Good", "Strong"];
    const colors = ["", "#EF4444", "#F59E0B", "#10B981", "#059669"];
    
    return { score, label: labels[score], color: colors[score], tips };
  }, [password]);

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((index) => (
          <motion.div
            key={index}
            initial={false}
            animate={{ 
              backgroundColor: index <= strength.score ? strength.color : '#E5E7EB',
              scale: index <= strength.score ? 1 : 0.95,
            }}
            transition={{ duration: 0.3 }}
            className="h-1.5 flex-1 rounded-full"
          />
        ))}
      </div>
      <div className="flex items-center justify-between mt-1">
        <p className="text-xs text-gray-500">{strength.label}</p>
        {strength.tips.length > 0 && (
          <p className="text-xs text-gray-400">{strength.tips[0]}</p>
        )}
      </div>
    </div>
  );
});

PasswordStrengthIndicator.displayName = "PasswordStrengthIndicator";

const StepIndicator = memo(({ currentStep }: { currentStep: RegistrationStep }) => {
  const steps = [
    { number: 1, label: "Account" },
    { number: 2, label: "Personal" },
    { number: 3, label: "Complete" },
  ];

  return (
    <div className="flex items-center justify-center gap-4 mb-8">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <motion.div
              initial={false}
              animate={{
                scale: currentStep === step.number ? 1.1 : 1,
                backgroundColor: currentStep >= step.number ? '#059669' : '#E5E7EB',
              }}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                currentStep >= step.number ? 'text-white' : 'text-gray-500'
              }`}
            >
              {currentStep > step.number ? (
                <Check size={16} />
              ) : (
                step.number
              )}
            </motion.div>
            <span className={`text-xs font-semibold ${
              currentStep >= step.number ? 'text-emerald-700' : 'text-gray-400'
            }`}>
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className="w-8 h-px bg-gray-300" />
          )}
        </div>
      ))}
    </div>
  );
});

StepIndicator.displayName = "StepIndicator";

// ============ Main Component ============
export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState<RegistrationStep>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<RegisterFormData>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
    agreeToTerms: false,
    phone: "",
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
    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  }, [errors]);

  const validateStep = useCallback((step: RegistrationStep) => {
    const newErrors: FormErrors = {};
    
    if (step === 1) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = "Full name is required";
      } else if (formData.fullName.trim().length < 3) {
        newErrors.fullName = "Name must be at least 3 characters";
      }
      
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
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }
    
    if (step === 2) {
      if (!formData.phone) {
        newErrors.phone = "Phone number is required";
      } else if (!/^01[0-9]{9}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
        newErrors.phone = "Please enter a valid phone number";
      }
      
      if (!formData.agreeToTerms) {
        newErrors.agreeToTerms = "You must agree to the terms and conditions";
      }
    }
    
    return newErrors;
  }, [formData]);

  const handleNextStep = useCallback(() => {
    const validationErrors = validateStep(currentStep);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setCurrentStep((prev) => (prev + 1) as RegistrationStep);
  }, [currentStep, validateStep]);

  const handlePrevStep = useCallback(() => {
    setCurrentStep((prev) => (prev - 1) as RegistrationStep);
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateStep(2);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSuccess(true);
      console.log("Registration submitted:", formData);
    } catch (error) {
      console.error("Registration error:", error);
    } finally {
      setIsLoading(false);
    }
  }, [formData, validateStep]);

  const inputClassName = (error?: string) => `
    w-full pl-11 pr-4 py-3.5 rounded-xl border transition-all duration-300 text-sm 
    focus:outline-none focus:ring-2 
    ${error 
      ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/50' 
      : 'border-gray-200 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white hover:border-gray-300'
    }
  `;

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#FAFAF9] px-4 py-12 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-transparent to-transparent" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/3 rounded-full blur-3xl pointer-events-none" />
      
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg"
      >
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200/80 overflow-hidden">
          {/* Header */}
          <div className="relative p-8 pb-6 bg-gradient-to-br from-emerald-950 to-emerald-900 text-white">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl" />
            <div className="relative">
              <motion.div
                initial={reduceMotion ? { scale: 1 } : { scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", ...SPRING_CONFIG }}
                className="h-14 w-14 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mb-4 border border-emerald-500/30"
              >
                <UserPlus size={28} />
              </motion.div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Create Account
              </h1>
              <p className="text-emerald-100/70 text-sm mt-1">
                Join the Al-Iman community in minutes
              </p>
            </div>
          </div>

          {/* Step Indicator */}
          <div className="px-8 pt-6">
            <StepIndicator currentStep={currentStep} />
          </div>

          {/* Form Content */}
          <div className="px-8 pb-8">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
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
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                  <p className="text-gray-600 text-sm mb-6">
                    Welcome to Al-Iman School & College
                  </p>
                  <Link
                    href="/Login"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-all"
                  >
                    Continue to Login
                    <ArrowRight size={16} />
                  </Link>
                </motion.div>
              ) : currentStep === 1 ? (
                <motion.form
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={(e) => { e.preventDefault(); handleNextStep(); }}
                  className="space-y-4"
                >
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                        activeInput === 'fullName' ? 'text-emerald-500' : 'text-gray-400'
                      }`} size={18} />
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        onFocus={() => setActiveInput('fullName')}
                        onBlur={() => setActiveInput(null)}
                        placeholder="Enter your full name"
                        className={inputClassName(errors.fullName)}
                        aria-invalid={!!errors.fullName}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                        activeInput === 'email' ? 'text-emerald-500' : 'text-gray-400'
                      }`} size={18} />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => setActiveInput('email')}
                        onBlur={() => setActiveInput(null)}
                        placeholder="name@example.com"
                        className={inputClassName(errors.email)}
                        aria-invalid={!!errors.email}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                        activeInput === 'password' ? 'text-emerald-500' : 'text-gray-400'
                      }`} size={18} />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        required
                        value={formData.password}
                        onChange={handleInputChange}
                        onFocus={() => setActiveInput('password')}
                        onBlur={() => setActiveInput(null)}
                        placeholder="Create a strong password"
                        className={`${inputClassName(errors.password)} pr-12`}
                        aria-invalid={!!errors.password}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password ? (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.password}
                      </p>
                    ) : (
                      <PasswordStrengthIndicator password={formData.password} />
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                        activeInput === 'confirmPassword' ? 'text-emerald-500' : 'text-gray-400'
                      }`} size={18} />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        required
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        onFocus={() => setActiveInput('confirmPassword')}
                        onBlur={() => setActiveInput(null)}
                        placeholder="Re-enter your password"
                        className={`${inputClassName(errors.confirmPassword)} pr-12`}
                        aria-invalid={!!errors.confirmPassword}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>

                  {/* Next Button */}
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 flex items-center justify-center gap-2 mt-6"
                  >
                    Continue
                    <ArrowRight size={16} />
                  </button>
                </motion.form>
              ) : (
                <motion.form
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {/* Role Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      I am a
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {ROLE_OPTIONS.map((role) => (
                        <button
                          key={role.value}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, role: role.value }))}
                          className={`p-3 rounded-xl border transition-all ${
                            formData.role === role.value
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                              : 'border-gray-200 hover:border-gray-300 text-gray-600'
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            {role.icon}
                            <span className="text-xs font-semibold">{role.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                        activeInput === 'phone' ? 'text-emerald-500' : 'text-gray-400'
                      }`} size={18} />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        onFocus={() => setActiveInput('phone')}
                        onBlur={() => setActiveInput(null)}
                        placeholder="01XXXXXXXXX"
                        className={inputClassName(errors.phone)}
                        aria-invalid={!!errors.phone}
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Terms */}
                  <div>
                    <label className="flex items-start gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        name="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onChange={handleInputChange}
                        className="mt-0.5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4 cursor-pointer"
                      />
                      <span className="text-xs text-gray-600 group-hover:text-gray-700">
                        I agree to the{" "}
                        <Link href="/terms" className="text-emerald-600 hover:underline font-medium">
                          Terms & Conditions
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="text-emerald-600 hover:underline font-medium">
                          Privacy Policy
                        </Link>
                      </span>
                    </label>
                    {errors.agreeToTerms && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.agreeToTerms}
                      </p>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 mt-6">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2"
                    >
                      <ArrowLeft size={16} />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Registering...
                        </>
                      ) : (
                        <>
                          <UserPlus size={16} />
                          Register
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="px-8 py-4 bg-gray-50/50 border-t border-gray-100">
            <p className="text-center text-xs text-gray-500">
              Already have an account?{" "}
              <Link href="/Login" className="text-emerald-600 font-semibold hover:underline">
                Sign in
              </Link>
            </p>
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
            Secure Registration
          </span>
          <span className="flex items-center gap-1">
            <Sparkles size={12} className="text-emerald-500" />
            Free Forever
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 size={12} className="text-emerald-500" />
            Verified Accounts
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}