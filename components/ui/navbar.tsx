"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, memo, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Home,
  Menu,
  X,
  ChevronDown,
  LogIn,
  Languages,
  BookOpen,
  UserPlus,
  CalendarCheck,
  Award,
  Wallet,
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  Clock,
  Search,
  ExternalLink,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

// Updated Navigation configuration based on school features
const navigationConfig = {
  mainLinks: [
    { name: "Home", href: "/", icon: <Home size={18} /> },
    { name: "About Us", href: "/about", icon: <GraduationCap size={18} /> },
    { name: "Contact", href: "/contact", icon: <Phone size={18} /> },
  ],
  resourceLinks: [
    {
      name: "Online Admission",
      href: "/admission",
      icon: <UserPlus size={18} />,
      description: "Apply for new session",
    },
    {
      name: "Leave Application",
      href: "/leave-application",
      icon: <CalendarCheck size={18} />,
      description: "Student leave request",
    },
    {
      name: "Routine & Result Portal",
      href: "/routine-result",
      icon: <Award size={18} />,
      description: "Exams, Routine & Marks",
    },
    {
      name: "Financial Overview",
      href: "/finance",
      icon: <Wallet size={18} />,
      description: "Fees, Accounts & Payments",
    },
  ],
  quickLinks: [
    { name: "Help Center", href: "/help", icon: <HelpCircle size={16} /> },
    { name: "Student Portal", href: "/portal/student", icon: <ExternalLink size={16} /> },
    { name: "Parent Portal", href: "/portal/parent", icon: <ExternalLink size={16} /> },
  ],
};

interface NavbarProps {
  className?: string;
  showTopBar?: boolean;
}

// Animation variants
const dropdownVariants = {
  hidden: { 
    opacity: 0, 
    y: 10, 
    scale: 0.95,
    transformOrigin: "top left"
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      type: "spring" as const,
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.05,
    }
  },
  exit: { 
    opacity: 0, 
    y: 10, 
    scale: 0.95,
    transition: {
      duration: 0.15,
    }
  },
};

const dropdownItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      type: "spring" as const,
      damping: 20,
      stiffness: 300,
    }
  },
};

const mobileMenuVariants = {
  hidden: { x: "100%" },
  visible: { 
    x: 0,
    transition: {
      type: "spring" as const,
      damping: 25,
      stiffness: 250,
    }
  },
  exit: { 
    x: "100%",
    transition: {
      type: "spring" as const,
      damping: 25,
      stiffness: 250,
    }
  },
};

export const Navbar = memo(function Navbar({ 
  className = "",
  showTopBar = true 
}: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState<"BN" | "EN">("EN");
const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  // Handle scroll effect with debounce
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setIsResourcesOpen(false);
    setMobileOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  // Handle dropdown with delay
  const handleMouseEnter = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsResourcesOpen(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      setIsResourcesOpen(false);
    }, 200);
  }, []);

  // Handle search
  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  }, [searchQuery]);

  // Toggle language
  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "EN" ? "BN" : "EN"));
  }, []);

  return (
    <>
      {/* Top Bar */}
      {showTopBar && (
        <div className="hidden lg:block fixed top-0 left-0 right-0 z-50 bg-[#0A1A14] text-white">
          <div className="max-w-[1200px] mx-auto px-4 py-1.5 flex items-center justify-between text-xs font-medium">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <Phone size={12} className="text-emerald-400" />
                +880 1234-567890
              </span>
              <span className="flex items-center gap-2">
                <Mail size={12} className="text-emerald-400" />
                info@alimanschool.edu
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={12} className="text-emerald-400" />
                Dhaka, Bangladesh
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-emerald-100/80">
                <Clock size={12} className="text-emerald-400" />
                Sun-Thu: 8:00 AM - 4:00 PM
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Header */}
      <header 
        className={`fixed ${showTopBar ? 'top-8 lg:top-8' : 'top-4'} left-0 right-0 z-50 w-full px-4 md:px-6 transition-all duration-300 ${className}`}
      >
        <nav
          className={`mx-auto flex max-w-[1200px] items-center justify-between px-4 h-16 md:h-20 rounded-2xl border transition-all duration-300 ${
            isScrolled
              ? "bg-white/95 backdrop-blur-lg shadow-lg border-gray-200"
              : "bg-[#0A1A14]/85 backdrop-blur-md shadow-lg border-emerald-800/30"
          }`}
        >
          {/* Logo Section */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative flex-shrink-0 h-10 w-10 md:h-12 md:w-12 rounded-full bg-white overflow-hidden border-2 border-emerald-500 shadow-md">
              <Image
                src="/Image/logo aliman.jpg"
                alt="Al-Iman School & College Logo"
                width={48}
                height={48}
                className="object-cover group-hover:scale-110 transition-transform duration-300"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className={`font-space text-[15px] md:text-lg font-bold tracking-tight transition-colors ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}>
                Al-Iman School & College
              </span>
              <span className={`text-[10px] md:text-xs mt-1 transition-colors ${
                isScrolled ? 'text-gray-600' : 'text-emerald-400/80'
              }`}>
                Knowledge • Faith • Excellence
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <ul className={`hidden lg:flex items-center gap-2 xl:gap-3 px-4 py-2 rounded-full border transition-all ${
            isScrolled 
              ? 'bg-gray-50/80 border-gray-200' 
              : 'bg-emerald-900/30 border-emerald-800/30'
          }`}>
            {/* Home Link */}
            <li>
              <Link
                href="/"
                className={`px-3 py-2 text-[13px] xl:text-sm font-medium transition-all rounded-lg ${
                  pathname === "/"
                    ? "text-emerald-400 font-semibold bg-emerald-500/10"
                    : `${isScrolled ? 'text-gray-700' : 'text-emerald-100/80'} hover:text-emerald-400 hover:bg-emerald-500/10`
                }`}
              >
                Home
              </Link>
            </li>

            {/* Academic & Info Dropdown */}
            <li
              className="relative group"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 text-[13px] xl:text-sm font-medium transition-all rounded-lg ${
                  isScrolled ? 'text-gray-700' : 'text-emerald-100/80'
                } hover:text-emerald-400 hover:bg-emerald-500/10`}
                aria-expanded={isResourcesOpen}
                aria-haspopup="true"
              >
                Academic & Portals
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    isResourcesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {isResourcesOpen && (
                  <motion.div
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute top-[120%] -left-20 w-80 bg-white rounded-2xl shadow-2xl p-3"
                  >
                    {/* Dropdown Header */}
                    <div className="px-3 py-2 border-b border-gray-100 mb-2">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Academic Portals
                      </p>
                    </div>
                    
                    <div className="grid gap-1">
                      {navigationConfig.resourceLinks.map((sub) => (
                        <motion.div key={sub.name} variants={dropdownItemVariants}>
                          <Link
                            href={sub.href}
                            className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                              pathname === sub.href
                                ? "bg-emerald-50 text-emerald-700"
                                : "hover:bg-emerald-50 text-gray-700 hover:text-emerald-700"
                            }`}
                          >
                            <span className={`p-2 rounded-lg transition-colors ${
                              pathname === sub.href
                                ? "bg-emerald-100 text-emerald-600"
                                : "bg-gray-100 text-gray-500 group-hover:bg-emerald-100 group-hover:text-emerald-600"
                            }`}>
                              {sub.icon}
                            </span>
                            <div className="flex flex-col">
                              <span className="text-[13px] font-semibold">
                                {sub.name}
                              </span>
                              <span className="text-[11px] text-gray-500">
                                {sub.description}
                              </span>
                            </div>
                            <ArrowRight 
                              size={14} 
                              className="ml-auto text-gray-300 group-hover:text-emerald-500 opacity-0 group-hover:opacity-100 transition-all" 
                            />
                          </Link>
                        </motion.div>
                      ))}
                    </div>

                    {/* Quick Links */}
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Quick Links
                      </p>
                      <div className="grid gap-1">
                        {navigationConfig.quickLinks.map((link) => (
                          <motion.div key={link.name} variants={dropdownItemVariants}>
                            <Link
                              href={link.href}
                              className="flex items-center gap-2 px-3 py-2 text-[12px] text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all"
                            >
                              <span className="text-emerald-500">{link.icon}</span>
                              {link.name}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* Other Main Links */}
            {navigationConfig.mainLinks.slice(1).map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`px-3 py-2 text-[13px] xl:text-sm font-medium transition-all rounded-lg ${
                    pathname === link.href
                      ? "text-emerald-400 font-semibold bg-emerald-500/10"
                      : `${isScrolled ? 'text-gray-700' : 'text-emerald-100/80'} hover:text-emerald-400 hover:bg-emerald-500/10`
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`hidden md:flex items-center justify-center w-10 h-10 rounded-full transition-all ${
                isScrolled
                  ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  : "bg-emerald-900/30 text-emerald-100 hover:bg-emerald-900/50"
              }`}
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`hidden md:flex items-center justify-center w-10 h-10 rounded-full transition-all text-xs font-bold ${
                isScrolled
                  ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  : "bg-emerald-900/30 text-emerald-100 hover:bg-emerald-900/50"
              }`}
              aria-label="Toggle language"
            >
              {language}
            </button>

            {/* Login Button */}
            <Link
              href="/Login"
              className="hidden md:flex items-center gap-2 bg-emerald-600 text-white px-4 lg:px-5 py-2.5 rounded-full text-[12px] lg:text-[13px] font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-900/30 hover:shadow-emerald-800/40"
            >
              <LogIn size={14} />
              Portal Login
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-full transition-all ${
                isScrolled
                  ? "bg-gray-100 text-gray-700"
                  : "bg-emerald-900/30 text-emerald-100"
              }`}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Search Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 mx-4 md:mx-6"
            >
              <form
                onSubmit={handleSearch}
                className="max-w-[1200px] mx-auto bg-white rounded-2xl shadow-2xl border border-gray-200 p-4"
              >
                <div className="flex items-center gap-3">
                  <Search size={20} className="text-gray-400" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for admissions, routine, results..."
                    className="flex-1 text-sm outline-none text-gray-800 placeholder-gray-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
                    aria-label="Close search"
                  >
                    <X size={18} />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-y-0 right-0 z-50 w-[85%] max-w-sm bg-white shadow-2xl lg:hidden flex flex-col"
            >
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-[#0A1A14]">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white overflow-hidden border-2 border-emerald-500">
                    <Image
                      src="/Image/logo aliman.jpg"
                      alt="Logo"
                      width={40}
                      height={40}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-space font-bold text-white">Al-Iman School</p>
                    <p className="text-xs text-emerald-400">Menu Navigation</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 hover:bg-emerald-900/50 rounded-full transition-colors text-white"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Menu Content */}
              <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                {/* Main Links */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">
                    Main Navigation
                  </p>
                  <div className="grid gap-2">
                    {navigationConfig.mainLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all bg-white ${
                          pathname === link.href
                            ? "border-emerald-500 border"
                            : "border border-transparent hover:border-gray-200"
                        }`}
                      >
                        <span className={`p-2 rounded-lg ${
                          pathname === link.href
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-gray-100 text-gray-600"
                        }`}>
                          {link.icon}
                        </span>
                        <span className="font-semibold text-gray-800">{link.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Resource Links */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">
                    Academic Sections & Portals
                  </p>
                  <div className="grid gap-2">
                    {navigationConfig.resourceLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all bg-white ${
                          pathname === link.href
                            ? "border-emerald-500 border"
                            : "border border-transparent hover:border-gray-200"
                        }`}
                      >
                        <span className={`p-2 rounded-lg ${
                          pathname === link.href
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-gray-100 text-gray-600"
                        }`}>
                          {link.icon}
                        </span>
                        <div>
                          <p className="font-semibold text-gray-800">{link.name}</p>
                          <p className="text-xs text-gray-500">{link.description}</p>
                        </div>
                        <ArrowRight size={16} className="ml-auto text-gray-300" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Quick Links */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">
                    Quick Links
                  </p>
                  <div className="grid gap-2">
                    {navigationConfig.quickLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white border border-transparent hover:border-gray-200 transition-all"
                      >
                        <span className="p-2 rounded-lg bg-gray-100 text-gray-600">
                          {link.icon}
                        </span>
                        <span className="font-semibold text-gray-800">{link.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Menu Footer */}
              <div className="p-4 border-t border-gray-200 bg-white">
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <button
                    onClick={toggleLanguage}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-colors"
                  >
                    <Languages size={16} />
                    {language === "EN" ? "বাংলা" : "English"}
                  </button>
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    <Phone size={16} />
                    Contact
                  </Link>
                </div>
                <Link
                  href="/Login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#0A1A14] text-white font-semibold hover:bg-emerald-900 transition-colors"
                >
                  <LogIn size={16} />
                  Portal Login
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
});

export { navigationConfig };