"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  FileText, 
  Send, 
  CheckCircle2,
  AlertCircle,
  User,
  Phone,
  Mail,
  CalendarDays,
  ChevronDown,
  Info
} from "lucide-react";
import { useState, useCallback, useMemo, memo } from "react";

// ============ Types ============
interface LeaveFormData {
  studentId: string;
  className: string;
  fromDate: string;
  toDate: string;
  reason: string;
  parentPhone: string;
  parentEmail: string;
}

interface FormErrors {
  [key: string]: string;
}

// ============ Constants ============
const QUICK_DURATIONS = [
  { label: "1 Day", days: 1 },
  { label: "2 Days", days: 2 },
  { label: "3 Days", days: 3 },
  { label: "1 Week", days: 7 },
];

const LEAVE_POLICIES = [
  "Medical leave requires doctor's note for 3+ days",
  "Family emergency leave needs guardian confirmation",
  "Leave requests must be submitted 24 hours in advance",
];

// ============ Sub-Components ============
const LeaveInfo = memo(() => (
  <div className="space-y-6">
    {/* Policies */}
    <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-5">
      <h3 className="text-sm font-bold text-amber-900 mb-3 flex items-center gap-2">
        <Info size={16} />
        Leave Policy Reminders
      </h3>
      <ul className="space-y-2">
        {LEAVE_POLICIES.map((policy, index) => (
          <li key={index} className="text-xs text-amber-800 flex items-start gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
            {policy}
          </li>
        ))}
      </ul>
    </div>

    {/* Contact Info */}
    <div className="bg-white border border-gray-200 rounded-2xl p-5">
      <h3 className="text-sm font-bold text-gray-900 mb-3">Need Help?</h3>
      <div className="space-y-2 text-xs text-gray-600">
        <p className="flex items-center gap-2">
          <User size={14} className="text-emerald-600" />
          Class Teacher: <span className="font-semibold">Mr. Rahman</span>
        </p>
        <p className="flex items-center gap-2">
          <Phone size={14} className="text-emerald-600" />
          Office: <span className="font-semibold">+880 1234-567890</span>
        </p>
        <p className="flex items-center gap-2">
          <Mail size={14} className="text-emerald-600" />
          Email: <span className="font-semibold">attendance@alimanschool.edu</span>
        </p>
      </div>
    </div>
  </div>
));

LeaveInfo.displayName = "LeaveInfo";

const FormField = memo(({ 
  label, 
  name, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  error,
  required = false,
  icon: Icon,
  className = "",
  min,
  max,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  className?: string;
  min?: string;
  max?: string;
}) => {
  return (
    <div className={className}>
      <label 
        htmlFor={name} 
        className="block text-sm font-semibold mb-2 text-gray-700"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <Icon 
            size={18} 
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" 
          />
        )}
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          className={`w-full px-4 ${Icon ? 'pl-12' : ''} py-3 rounded-xl border transition-all duration-200 ${
            error 
              ? "border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50/50" 
              : "border-gray-200 focus:border-emerald-500 focus:ring-emerald-500/20 bg-white"
          } focus:outline-none focus:ring-2 hover:border-gray-300`}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-red-600 flex items-center gap-1">
          <AlertCircle size={14} />
          {error}
        </p>
      )}
    </div>
  );
});

FormField.displayName = "FormField";

// ============ Main Component ============
export default function LeaveApplicationSection() {
  const [formData, setFormData] = useState<LeaveFormData>({
    studentId: "",
    className: "",
    fromDate: "",
    toDate: "",
    reason: "",
    parentPhone: "",
    parentEmail: "",
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
    
    // Clear duration selection if dates change manually
    if (name === 'fromDate' || name === 'toDate') {
      setSelectedDuration(null);
    }
  }, [errors]);

  const calculateLeaveDays = useMemo(() => {
    if (formData.fromDate && formData.toDate) {
      const from = new Date(formData.fromDate);
      const to = new Date(formData.toDate);
      const diffTime = Math.abs(to.getTime() - from.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return diffDays > 0 ? diffDays : 0;
    }
    return null;
  }, [formData.fromDate, formData.toDate]);

  const handleQuickDuration = useCallback((days: number) => {
    setSelectedDuration(days);
    
    const today = new Date();
    const toDate = new Date(today);
    toDate.setDate(today.getDate() + days - 1);
    
    const formatDate = (date: Date) => {
      return date.toISOString().split('T')[0];
    };
    
    setFormData(prev => ({
      ...prev,
      fromDate: formatDate(today),
      toDate: formatDate(toDate),
    }));
  }, []);

  const validateForm = useCallback(() => {
    const newErrors: FormErrors = {};
    
    if (!formData.studentId.trim()) {
      newErrors.studentId = "Student ID is required";
    }
    
    if (!formData.className.trim()) {
      newErrors.className = "Class & section is required";
    }
    
    if (!formData.fromDate) {
      newErrors.fromDate = "From date is required";
    }
    
    if (!formData.toDate) {
      newErrors.toDate = "To date is required";
    }
    
    if (formData.fromDate && formData.toDate) {
      const from = new Date(formData.fromDate);
      const to = new Date(formData.toDate);
      if (to < from) {
        newErrors.toDate = "To date must be after from date";
      }
    }
    
    if (!formData.reason.trim()) {
      newErrors.reason = "Reason for leave is required";
    } else if (formData.reason.trim().length < 10) {
      newErrors.reason = "Please provide a detailed reason (minimum 10 characters)";
    }
    
    if (formData.parentPhone && !/^01[0-9]{9}$/.test(formData.parentPhone.replace(/[^0-9]/g, ""))) {
      newErrors.parentPhone = "Please enter a valid phone number";
    }
    
    if (formData.parentEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.parentEmail)) {
      newErrors.parentEmail = "Please enter a valid email address";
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
    
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSuccess(true);
      // Reset form after success
      setFormData({
        studentId: "",
        className: "",
        fromDate: "",
        toDate: "",
        reason: "",
        parentPhone: "",
        parentEmail: "",
      });
      setSelectedDuration(null);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100,
      },
    },
  };

  return (
    <section className="py-20 lg:py-28 bg-[#FAFAF9] px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          {/* Left Column - Info */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <motion.div variants={itemVariants}>
              <span className="text-emerald-700 font-semibold text-sm uppercase tracking-wider">
                Leave Request Portal
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3 text-gray-900 leading-tight">
                Online Leave
                <br />
                Application
              </h2>
              <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                শিক্ষার্থীর ছুটির জন্য প্রয়োজনীয় দিন এবং কারণ উল্লেখ করে আবেদন করুন।
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-8">
              <LeaveInfo />
            </motion.div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-2"
          >
            <motion.form
              onSubmit={handleSubmit}
              variants={itemVariants}
              className="bg-white rounded-3xl border border-gray-200 overflow-hidden"
            >
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 md:p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-50 flex items-center justify-center"
                  >
                    <CheckCircle2 size={48} className="text-emerald-500" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Leave Application Submitted!</h3>
                  <p className="text-gray-600 mb-6">
                    Your leave request has been submitted successfully. You will receive confirmation via SMS/Email.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold"
                  >
                    Submit Another Application
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Form Header */}
                  <div className="p-8 md:p-10 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Leave Details</h3>
                    <p className="text-sm text-gray-600">Please fill in the required information</p>
                  </div>

                  <div className="p-8 md:p-10 space-y-6">
                    {/* Student Info Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.div variants={itemVariants}>
                        <FormField
                          label="Student ID / Roll No"
                          name="studentId"
                          value={formData.studentId}
                          onChange={handleChange}
                          placeholder="e.g. 2026014"
                          error={errors.studentId}
                          required
                          icon={User}
                        />
                      </motion.div>

                      <motion.div variants={itemVariants}>
                        <FormField
                          label="Class & Section"
                          name="className"
                          value={formData.className}
                          onChange={handleChange}
                          placeholder="e.g. Class 9 - A"
                          error={errors.className}
                          required
                          icon={FileText}
                        />
                      </motion.div>
                    </div>

                    {/* Duration Section */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-700">
                          Quick Select Duration
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {QUICK_DURATIONS.map((duration) => (
                            <button
                              key={duration.days}
                              type="button"
                              onClick={() => handleQuickDuration(duration.days)}
                              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                                selectedDuration === duration.days
                                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                              }`}
                            >
                              {duration.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div variants={itemVariants}>
                          <FormField
                            label="From Date"
                            name="fromDate"
                            type="date"
                            value={formData.fromDate}
                            onChange={handleChange}
                            error={errors.fromDate}
                            required
                            icon={Calendar}
                          />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                          <FormField
                            label="To Date"
                            name="toDate"
                            type="date"
                            value={formData.toDate}
                            onChange={handleChange}
                            error={errors.toDate}
                            required
                            icon={CalendarDays}
                            min={formData.fromDate}
                          />
                        </motion.div>
                      </div>

                      {/* Duration Summary */}
                      <AnimatePresence>
                        {calculateLeaveDays !== null && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700">
                              <Clock size={16} />
                              <span className="text-sm font-semibold">
                                Total Leave: {calculateLeaveDays} {calculateLeaveDays === 1 ? 'Day' : 'Days'}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Reason Section */}
                    <motion.div variants={itemVariants}>
                      <FormField
                        label="Reason for Leave"
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        placeholder="ছুটির কারণ বিস্তারিত লিখুন..."
                        error={errors.reason}
                        required
                      />
                    </motion.div>

                    {/* Parent Contact Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                      <motion.div variants={itemVariants}>
                        <FormField
                          label="Parent's Phone (Optional)"
                          name="parentPhone"
                          type="tel"
                          value={formData.parentPhone}
                          onChange={handleChange}
                          placeholder="01XXXXXXXXX"
                          error={errors.parentPhone}
                          icon={Phone}
                        />
                      </motion.div>

                      <motion.div variants={itemVariants}>
                        <FormField
                          label="Parent's Email (Optional)"
                          name="parentEmail"
                          type="email"
                          value={formData.parentEmail}
                          onChange={handleChange}
                          placeholder="parent@email.com"
                          error={errors.parentEmail}
                          icon={Mail}
                        />
                      </motion.div>
                    </div>

                    {/* Submit Button */}
                    <motion.div variants={itemVariants} className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-lg"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <FileText size={18} />
                            Apply for Leave
                          </>
                        )}
                      </button>
                    </motion.div>
                  </div>
                </>
              )}
            </motion.form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}