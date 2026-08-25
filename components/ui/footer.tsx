"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
// import {
//   GraduationCap,
//   Phone,
//   Mail,
//   MapPin,
//   Facebook,
//   Youtube,
//   Globe,
//   ArrowUpRight,
//   Heart,
// } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-emerald-950 text-slate-300 pt-16 pb-8 border-t border-emerald-900">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-emerald-900/60">
          
          {/* Col 1: Brand & About */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <div className="relative h-12 w-12 rounded-full bg-white overflow-hidden border-2 border-emerald-400 shrink-0">
                <Image
                  src="/Image/logo aliman.jpg"
                  alt="Al-Iman School & College Logo"
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold text-white tracking-tight">
                  Al-Iman School & College
                </span>
                <span className="text-xs text-emerald-400 mt-1">
                  Knowledge • Faith • Excellence
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              আধুনিক শিক্ষা, ধর্মীয় মূল্যবোধ এবং প্রযুক্তি নির্ভর শিক্ষাদানের মাধ্যমে শিক্ষার্থীদের সুনাগরিক হিসেবে গড়ে তোলাই আমাদের লক্ষ্য।
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-emerald-900/80 hover:bg-emerald-600 text-slate-200 hover:text-white flex items-center justify-center transition-all"
              >
                {/* <Facebook size={18} /> */}
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-emerald-900/80 hover:bg-emerald-600 text-slate-200 hover:text-white flex items-center justify-center transition-all"
              >
                {/* <Youtube size={18} />
              </a>
              <a
                href="/"
                aria-label="Website"
                className="w-9 h-9 rounded-full bg-emerald-900/80 hover:bg-emerald-600 text-slate-200 hover:text-white flex items-center justify-center transition-all"
              >
                <Globe size={18} /> */}
              </a>
            </div>
          </div>

          {/* Col 2: Academic Portals */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase border-b border-emerald-800/80 pb-2">
              Portals & Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/admission"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1 group"
                >
                  Online Admission
                  {/* <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /> */}
                </Link>
              </li>
              <li>
                <Link
                  href="/leave"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1 group"
                >
                  Leave Application
                  {/* <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /> */}
                </Link>
              </li>
              <li>
                <Link
                  href="/academic-portal"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1 group"
                >
                  Routine & Result
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/finance"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1 group"
                >
                  Fees & Payments
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1 group"
                >
                  Portal Login
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase border-b border-emerald-800/80 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-emerald-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-emerald-400 transition-colors">
                  Academic Info
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-emerald-400 transition-colors">
                  Help Center / FAQ
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-emerald-400 transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase border-b border-emerald-800/80 pb-2">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-emerald-400 shrink-0" />
                <span>+880 1234-567890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-emerald-400 shrink-0" />
                <span>info@alimanschool.edu</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Al-Iman School & College. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-emerald-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-emerald-400 transition-colors">
              Terms of Service
            </Link>
            <button
              onClick={scrollToTop}
              className="text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}