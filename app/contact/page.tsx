"use client";

import { useState, useCallback, memo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageSquare,
  Building2,
  Users,
  GraduationCap,
  ArrowRight,
  Globe,
} from "lucide-react";
import Link from "next/link";

// ============ Types ============
interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  department: string;
  phone: string;
}

interface FormErrors {
  [key: string]: string;
}

// ============ Constants ============
const DEPARTMENTS = [
  "General Inquiry",
  "Admission Department",
  "Academic Affairs",
  "Accounts & Finance",
  "Technical Support",
  "Complaints & Suggestions",
];

const CONTACT_METHODS = [
  {
    icon: <Phone size={20} />,
    title: "Phone",
    value: "+880 1234-567890",
    sub: "Sun-Thu, 8AM-4PM",
    color: "bg-emerald-50 text-emerald-600",
    href: "tel:+8801234567890",
  },
  {
    icon: <Mail size={20} />,
    title: "Email",
    value: "info@alimanschool.edu",
    sub: "Reply within 24h",
    color: "bg-blue-50 text-blue-600",
    href: "mailto:info@alimanschool.edu",
  },
  {
    icon: <MapPin size={20} />,
    title: "Location",
    value: "Dhaka, Bangladesh",
    sub: "View on map",
    color: "bg-purple-50 text-purple-600",
    href: "#map",
  },
  {
    icon: <Clock size={20} />,
    title: "Office Hours",
    value: "Sun - Thu",
    sub: "8:00 AM - 4:00 PM",
    color: "bg-amber-50 text-amber-600",
    href: "#hours",
  },
];

// ============ Sub-Components ============
const ContactMethodCard = memo(({ method, index }: { method: typeof CONTACT_METHODS[0]; index: number }) => {
  const reduceMotion = useReducedMotion();
  
  return (
    <motion.a
      href={method.href}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group flex items-start gap-4 p-4 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all"
    >
      <div className={`p-3 rounded-xl ${method.color}`}>
        {method.icon}
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-500">{method.title}</p>
        <p className="text-sm font-bold text-gray-800">{method.value}</p>
        <p className="text-xs text-gray-500 mt-0.5">{method.sub}</p>
      </div>
      <ArrowRight size={16} className="ml-auto text-gray-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
    </motion.a>
  );
});

ContactMethodCard.displayName = "ContactMethodCard";

// ============ Main Component ============
export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    department: "",
    phone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeInput, setActiveInput] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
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
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    
    if (!formData.department) {
      newErrors.department = "Please select a department";
    }
    
    if (formData.phone && !/^01[0-9]{9}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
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
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSuccess(true);
      console.log("Contact form submitted:", formData);
      
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        department: "",
        phone: "",
      });
      
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm]);

  const inputClassName = (error?: string) => `
    w-full px-4 py-3 rounded-xl border transition-all duration-300 text-sm 
    focus:outline-none focus:ring-2 
    ${error 
      ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/50' 
      : 'border-gray-200 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white hover:border-gray-300'
    }
  `;

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-gray-900 pt-28 pb-16 px-4 relative">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-transparent to-transparent pointer-events-none" />
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />
      
      <div className="relative max-w-[1200px] mx-auto space-y-12">
        
        {/* Header */}
        <section className="text-center space-y-4 max-w-2xl mx-auto py-8">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200"
          >
            <MessageSquare size={16} />
            <span>We're Here to Help</span>
          </motion.div>
          
          <motion.h1
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-space text-4xl md:text-6xl font-bold text-gray-900"
          >
            Contact Us
          </motion.h1>
          
          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-gray-600 text-sm md:text-base"
          >
            যে কোনো তথ্য বা অনুসন্ধানের জন্য নিচের ফর্মটি পূরণ করুন অথবা সরাসরি যোগাযোগ করুন।
          </motion.p>
        </section>

        {/* Quick Contact Methods */}
        <motion.section
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {CONTACT_METHODS.map((method, index) => (
            <ContactMethodCard key={index} method={method} index={index} />
          ))}
        </motion.section>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Contact Details Card */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="bg-gradient-to-br from-emerald-950 to-emerald-900 text-white p-8 rounded-3xl shadow-xl space-y-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/20 rounded-full blur-2xl" />
            
            <div className="relative space-y-6">
              <h2 className="font-space text-xl font-bold text-emerald-400">Get in Touch</h2>
              
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="text-emerald-400 shrink-0 mt-1" size={18} />
                  <div>
                    <p className="font-semibold text-white">Address</p>
                    <p className="text-emerald-100/70">Dhaka, Bangladesh</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="text-emerald-400 shrink-0 mt-1" size={18} />
                  <div>
                    <p className="font-semibold text-white">Phone</p>
                    <p className="text-emerald-100/70">+880 1234-567890</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="text-emerald-400 shrink-0 mt-1" size={18} />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p className="text-emerald-100/70">info@alimanschool.edu</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="text-emerald-400 shrink-0 mt-1" size={18} />
                  <div>
                    <p className="font-semibold text-white">Office Hours</p>
                    <p className="text-emerald-100/70">Sun - Thu: 8:00 AM - 4:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="relative pt-6 border-t border-emerald-800/50">
              <p className="text-xs text-emerald-400 mb-3">Follow Us</p>
              {/* <div className="flex gap-3">
                <a href="#" className="p-2 rounded-lg bg-emerald-800/50 hover:bg-emerald-700/50 transition-colors">
                  <Facebook size={16} />
                </a>
                <a href="#" className="p-2 rounded-lg bg-emerald-800/50 hover:bg-emerald-700/50 transition-colors">
                  <Youtube size={16} />
                </a>
                <a href="#" className="p-2 rounded-lg bg-emerald-800/50 hover:bg-emerald-700/50 transition-colors">
                  <Instagram size={16} />
                </a>
                <a href="#" className="p-2 rounded-lg bg-emerald-800/50 hover:bg-emerald-700/50 transition-colors">
                  <Globe size={16} />
                </a>
              </div> */}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2 bg-white p-8 rounded-3xl border border-gray-200 shadow-xl"
          >
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-16"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-50 flex items-center justify-center"
                  >
                    <CheckCircle2 size={48} className="text-emerald-500" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600 text-sm">We'll get back to you within 24 hours.</p>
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
                      transition: { staggerChildren: 0.08 },
                    },
                  }}
                  className="space-y-4"
                >
                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="grid md:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        onFocus={() => setActiveInput('name')}
                        onBlur={() => setActiveInput(null)}
                        placeholder="Full Name"
                        className={inputClassName(errors.name)}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={14} />
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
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
                      {errors.email && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={14} />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="grid md:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                        Department *
                      </label>
                      <select
                        name="department"
                        required
                        value={formData.department}
                        onChange={handleInputChange}
                        className={inputClassName(errors.department)}
                        aria-invalid={!!errors.department}
                      >
                        <option value="">Select Department</option>
                        {DEPARTMENTS.map(dept => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                      </select>
                      {errors.department && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={14} />
                          {errors.department}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="01XXXXXXXXX"
                        className={inputClassName(errors.phone)}
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={14} />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  >
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Inquiry Topic"
                      className={inputClassName(errors.subject)}
                      aria-invalid={!!errors.subject}
                    />
                    {errors.subject && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.subject}
                      </p>
                    )}
                  </motion.div>

                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  >
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message here..."
                      className={`${inputClassName(errors.message)} resize-none`}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.message}
                      </p>
                    )}
                  </motion.div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={reduceMotion ? {} : { scale: 1.02 }}
                    whileTap={reduceMotion ? {} : { scale: 0.98 }}
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className={`w-full font-semibold py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 ${
                      isSubmitting 
                        ? "bg-emerald-400 cursor-not-allowed" 
                        : "bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30"
                    } text-white`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </div>
  );
}