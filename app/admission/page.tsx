"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  UserPlus, 
  FileCheck, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  Calendar,
  FileText,
  Phone,
  MapPin,
  ArrowRight,
  Loader2
} from "lucide-react";
import { useState, memo, useCallback } from "react";

// ============ Types ============
interface FormData {
  studentName: string;
  applyingClass: string;
  guardianName: string;
  phone: string;
  address: string;
  email: string;
  dateOfBirth: string;
  previousSchool: string;
}

interface FormErrors {
  [key: string]: string;
}

// ============ Constants ============
const CLASS_OPTIONS = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9 (Science)",
  "Class 9 (Arts)",
  "Class 9 (Commerce)",
  "Class 11 (College)",
];

const DOCUMENT_REQUIREMENTS = [
  "Birth Certificate",
  "Previous Report Card",
  "Passport Size Photo",
  "Guardian's NID Copy",
];

const ADMISSION_STEPS = [
  { icon: UserPlus, label: "Fill Application" },
  { icon: FileCheck, label: "Document Review" },
  { icon: CheckCircle2, label: "Confirmation" },
];

// ============ Sub-Components ============
const AdmissionInfo = memo(() => (
  <div className="lg:sticky lg:top-8 space-y-8">
    {/* Deadline Notice */}
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-amber-700">
      <Calendar size={16} />
      <span className="text-sm font-medium">Deadline: December 30, 2025</span>
    </div>

    {/* Main Heading */}
    <div>
      <span className="text-emerald-700 font-semibold text-sm uppercase tracking-wider">
        Online Admission 2026-2027
      </span>
      <h2 className="text-4xl md:text-5xl font-bold mt-3 text-gray-900 leading-tight">
        Begin Your Child's
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-500">
          Educational Journey
        </span>
      </h2>
      <p className="text-gray-600 mt-4 text-lg leading-relaxed">
        সহজেই আপনার সন্তানের অনলাইন ভর্তির আবেদন সম্পন্ন করুন। আমাদের ভর্তি প্রক্রিয়া সম্পূর্ণ ডিজিটাল এবং স্বচ্ছ।
      </p>
    </div>

    {/* Steps */}
    <div className="space-y-3">
      {ADMISSION_STEPS.map((step, index) => (
        <div key={index} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
            <step.icon size={20} className="text-emerald-600" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-400">0{index + 1}</span>
            <span className="text-sm font-semibold text-gray-700">{step.label}</span>
          </div>
          {index < ADMISSION_STEPS.length - 1 && (
            <ArrowRight size={16} className="text-gray-300 ml-2" />
          )}
        </div>
      ))}
    </div>

    {/* Required Documents */}
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <FileText size={20} className="text-emerald-600" />
        Required Documents
      </h3>
      <ul className="space-y-2">
        {DOCUMENT_REQUIREMENTS.map((doc, index) => (
          <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
            <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
            {doc}
          </li>
        ))}
      </ul>
    </div>

    {/* Contact Info */}
    <div className="space-y-2 text-sm text-gray-600">
      <p className="flex items-center gap-2">
        <Phone size={16} className="text-emerald-600" />
        Admission Helpline: <span className="font-semibold">+880 1234-567890</span>
      </p>
      <p className="flex items-center gap-2">
        <MapPin size={16} className="text-emerald-600" />
        Campus: Dhaka, Bangladesh
      </p>
    </div>
  </div>
));

AdmissionInfo.displayName = "AdmissionInfo";

const FormField = memo(({ 
  label, 
  name, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  error,
  required = false,
  className = "",
  children 
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div className={className}>
      <label 
        htmlFor={name} 
        className="block text-sm font-semibold mb-2 text-gray-700"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children || (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 ${
            error 
              ? "border-red-300 focus:border-red-500 focus:ring-red-500/20" 
              : "border-gray-200 focus:border-emerald-500 focus:ring-emerald-500/20"
          } focus:outline-none focus:ring-2 hover:border-gray-300`}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-600 flex items-center gap-1">
          <AlertCircle size={14} />
          {error}
        </p>
      )}
    </div>
  );
});

FormField.displayName = "FormField";

// ============ Main Component ============
export default function AdmissionSection() {
  const [formData, setFormData] = useState<FormData>({
    studentName: "",
    applyingClass: "",
    guardianName: "",
    phone: "",
    address: "",
    email: "",
    dateOfBirth: "",
    previousSchool: "",
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
  }, [errors]);

  const validateForm = useCallback(() => {
    const newErrors: FormErrors = {};
    
    if (!formData.studentName.trim()) {
      newErrors.studentName = "Student name is required";
    }
    
    if (!formData.applyingClass) {
      newErrors.applyingClass = "Please select a class";
    }
    
    if (!formData.guardianName.trim()) {
      newErrors.guardianName = "Guardian name is required";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^01[0-9]{9}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
    }
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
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
        studentName: "",
        applyingClass: "",
        guardianName: "",
        phone: "",
        address: "",
        email: "",
        dateOfBirth: "",
        previousSchool: "",
      });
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
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
        >
          {/* Left Column - Information */}
          <AdmissionInfo />

          {/* Right Column - Form */}
          <motion.form
            onSubmit={handleSubmit}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200"
          >
            {/* Form Header */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900">Application Form</h3>
              <p className="text-sm text-gray-500 mt-1">Fill in the required information below</p>
            </div>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 15 }}
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-50 flex items-center justify-center"
                >
                  <CheckCircle2 size={48} className="text-emerald-500" />
                </motion.div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h4>
                <p className="text-gray-600 mb-6">
                  Thank you for your application. Our admission team will contact you within 48 hours.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="text-emerald-600 hover:text-emerald-700 font-semibold"
                >
                  Submit Another Application
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={itemVariants}>
                  <FormField
                    label="Student's Full Name"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="শিক্ষার্থীর পূর্ণ নাম"
                    error={errors.studentName}
                    required
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    label="Date of Birth"
                    name="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    error={errors.dateOfBirth}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    label="Applying Class"
                    name="applyingClass"
                    value={formData.applyingClass}
                    onChange={handleChange}
                    error={errors.applyingClass}
                    required
                  >
                    <select
                      id="applyingClass"
                      name="applyingClass"
                      value={formData.applyingClass}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 ${
                        errors.applyingClass 
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500/20" 
                          : "border-gray-200 focus:border-emerald-500 focus:ring-emerald-500/20"
                      } focus:outline-none focus:ring-2 hover:border-gray-300`}
                    >
                      <option value="">Select Class</option>
                      {CLASS_OPTIONS.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </FormField>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    label="Previous School (if any)"
                    name="previousSchool"
                    value={formData.previousSchool}
                    onChange={handleChange}
                    placeholder="পূর্ববর্তী প্রতিষ্ঠান"
                    error={errors.previousSchool}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    label="Guardian's Name"
                    name="guardianName"
                    value={formData.guardianName}
                    onChange={handleChange}
                    placeholder="অভিভাবকের নাম"
                    error={errors.guardianName}
                    required
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="01XXXXXXXXX"
                    error={errors.phone}
                    required
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    label="Email (optional)"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    error={errors.email}
                  />
                </motion.div>

                <motion.div variants={itemVariants} className="md:col-span-2">
                  <FormField
                    label="Present Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="বর্তমান ঠিকানা"
                    error={errors.address}
                  >
                    <textarea
                      id="address"
                      name="address"
                      rows={3}
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="বর্তমান ঠিকানা"
                      className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 ${
                        errors.address 
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500/20" 
                          : "border-gray-200 focus:border-emerald-500 focus:ring-emerald-500/20"
                      } focus:outline-none focus:ring-2 hover:border-gray-300 resize-none`}
                    />
                  </FormField>
                </motion.div>

                <motion.div variants={itemVariants} className="md:col-span-2 mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 disabled:cursor-not-allowed text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Submit Application
                      </>
                    )}
                  </button>
                </motion.div>
              </div>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}