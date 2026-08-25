"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Download, 
  Calendar, 
  Award, 
  BookOpen,
  CheckCircle2,
  AlertCircle,
  FileDown,
  Clock,
  GraduationCap,
  TrendingUp,
  ChevronRight,
  X,
  Loader2
} from "lucide-react";
import { useState, useCallback, useMemo, memo } from "react";

// ============ Types ============
type TabType = "routine" | "result";

interface RoutineItem {
  id: number;
  class: string;
  group: string;
  updateDate: string;
  fileSize: string;
  examDate: string;
  isNew?: boolean;
}

interface ResultData {
  studentName: string;
  roll: string;
  class: string;
  exam: string;
  gpa: string;
  grade: string;
  subjects: {
    name: string;
    marks: number;
    grade: string;
  }[];
}

// ============ Constants ============
const CLASS_OPTIONS = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];

const EXAM_TERMS = [
  "Half Yearly Exam 2026",
  "Final Exam 2026",
  "Mid Term Exam 2026",
  "Annual Exam 2026",
];

const ROUTINE_DATA: RoutineItem[] = [
  {
    id: 1,
    class: "Class 9",
    group: "Science",
    updateDate: "August 2026",
    fileSize: "2.4 MB",
    examDate: "Final Exam: Dec 2026",
    isNew: true,
  },
  {
    id: 2,
    class: "Class 10",
    group: "All Groups",
    updateDate: "August 2026",
    fileSize: "3.1 MB",
    examDate: "Final Exam: Dec 2026",
  },
  {
    id: 3,
    class: "Class 11",
    group: "Science",
    updateDate: "September 2026",
    fileSize: "2.8 MB",
    examDate: "Half Yearly: Oct 2026",
    isNew: true,
  },
  {
    id: 4,
    class: "Class 12",
    group: "Humanities",
    updateDate: "September 2026",
    fileSize: "1.9 MB",
    examDate: "Half Yearly: Oct 2026",
  },
];

const MOCK_RESULT: ResultData = {
  studentName: "Abdullah Al Mahmud",
  roll: "2026014",
  class: "Class 9 - Science",
  exam: "Half Yearly Exam 2026",
  gpa: "5.00",
  grade: "A+",
  subjects: [
    { name: "Bangla", marks: 95, grade: "A+" },
    { name: "English", marks: 92, grade: "A+" },
    { name: "Mathematics", marks: 98, grade: "A+" },
    { name: "Physics", marks: 94, grade: "A+" },
    { name: "Chemistry", marks: 91, grade: "A+" },
    { name: "Biology", marks: 96, grade: "A+" },
  ],
};

// ============ Sub-Components ============
const ResultSearchForm = memo(({ 
  onSearch 
}: { 
  onSearch: (data: ResultData) => void;
}) => {
  const [roll, setRoll] = useState("");
  const [exam, setExam] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [error, setError] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!roll.trim()) {
      setError("Please enter student roll number");
      return;
    }
    
    if (!exam) {
      setError("Please select exam term");
      return;
    }
    
    setError("");
    setIsSearching(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      onSearch(MOCK_RESULT);
    } catch (error) {
      console.error("Search error:", error);
      setError("An error occurred. Please try again.");
    } finally {
      setIsSearching(false);
    }
  }, [roll, exam, onSearch]);

  return (
    <form onSubmit={handleSearch} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="roll" className="block text-sm font-semibold mb-2 text-gray-300">
            Student Roll / ID *
          </label>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              id="roll"
              type="text"
              value={roll}
              onChange={(e) => setRoll(e.target.value)}
              placeholder="e.g. 2026014"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#1A1F2E] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>
        </div>

        <div>
          <label htmlFor="class" className="block text-sm font-semibold mb-2 text-gray-300">
            Class
          </label>
          <select
            id="class"
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#1A1F2E] border border-gray-700 text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
          >
            <option value="">Select Class</option>
            {CLASS_OPTIONS.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="exam" className="block text-sm font-semibold mb-2 text-gray-300">
            Exam Term *
          </label>
          <select
            id="exam"
            value={exam}
            onChange={(e) => setExam(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#1A1F2E] border border-gray-700 text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
          >
            <option value="">Select Exam</option>
            {EXAM_TERMS.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-red-400 flex items-center gap-2"
        >
          <AlertCircle size={14} />
          {error}
        </motion.p>
      )}

      <motion.button
        type="submit"
        disabled={isSearching}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 disabled:cursor-not-allowed text-white font-bold rounded-xl flex items-center justify-center gap-2 px-8 py-3 transition-all shadow-lg shadow-emerald-600/20"
      >
        {isSearching ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Searching...
          </>
        ) : (
          <>
            <Search size={18} />
            Find Result
          </>
        )}
      </motion.button>
    </form>
  );
});

ResultSearchForm.displayName = "ResultSearchForm";

const ResultDisplay = memo(({ 
  result, 
  onClose 
}: { 
  result: ResultData;
  onClose: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mt-8"
    >
      <div className="bg-[#1A1F2E] border border-gray-700 rounded-2xl overflow-hidden">
        {/* Result Header */}
        <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-emerald-600/10 to-transparent">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">{result.studentName}</h3>
              <p className="text-sm text-gray-400">Roll: {result.roll} • {result.class}</p>
              <p className="text-sm text-gray-400 mt-1">{result.exam}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Close result"
            >
              <X size={20} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* GPA Summary */}
        <div className="grid grid-cols-2 gap-4 p-6 border-b border-gray-700">
          <div className="text-center p-4 bg-gray-800/50 rounded-xl">
            <p className="text-sm text-gray-400 mb-1">GPA</p>
            <p className="text-4xl font-bold text-emerald-400">{result.gpa}</p>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-xl">
            <p className="text-sm text-gray-400 mb-1">Grade</p>
            <p className="text-4xl font-bold text-emerald-400">{result.grade}</p>
          </div>
        </div>

        {/* Subject Grades */}
        <div className="p-6">
          <h4 className="text-sm font-semibold text-gray-300 mb-4">Subject Wise Grades</h4>
          <div className="space-y-3">
            {result.subjects.map((subject, index) => (
              <motion.div
                key={subject.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <BookOpen size={16} className="text-emerald-400" />
                  <span className="text-sm font-medium text-gray-200">{subject.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-400">{subject.marks}</span>
                  <span className="text-sm font-bold text-emerald-400 w-8 text-right">{subject.grade}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
});

ResultDisplay.displayName = "ResultDisplay";

const RoutineList = memo(() => {
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  const handleDownload = useCallback(async (id: number) => {
    setDownloadingId(id);
    
    // Simulate download
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log(`Downloaded routine ${id}`);
    } catch (error) {
      console.error("Download error:", error);
    } finally {
      setDownloadingId(null);
    }
  }, []);

  return (
    <div className="space-y-4">
      {ROUTINE_DATA.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="group p-5 bg-[#1A1F2E] rounded-2xl border border-gray-700 hover:border-emerald-500/50 transition-all duration-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-emerald-600/10 border border-emerald-600/20">
                <BookOpen className="text-emerald-400" size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-white">{item.class} ({item.group}) Routine</h4>
                  {item.isNew && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600/20 text-emerald-400 text-xs font-semibold">
                      New
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1">Updated: {item.updateDate}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {item.examDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileDown size={12} />
                    {item.fileSize}
                  </span>
                </div>
              </div>
            </div>
            <motion.button
              onClick={() => handleDownload(item.id)}
              disabled={downloadingId === item.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600/20 text-emerald-400 font-bold text-xs hover:bg-emerald-600/30 transition-colors disabled:opacity-50"
            >
              {downloadingId === item.id ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download size={14} />
                  Download PDF
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
});

RoutineList.displayName = "RoutineList";

// ============ Main Component ============
export default function AcademicPortalSection() {
  const [activeTab, setActiveTab] = useState<TabType>("result");
  const [showResult, setShowResult] = useState(false);
  const [resultData, setResultData] = useState<ResultData | null>(null);

  const handleSearchResult = useCallback((data: ResultData) => {
    setResultData(data);
    setShowResult(true);
  }, []);

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
    setShowResult(false);
    setResultData(null);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <section className="py-20 lg:py-28 bg-[#0C0F17] text-white px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 text-emerald-400 font-semibold text-sm uppercase tracking-wider"
          >
            <GraduationCap size={16} />
            Academic Information
          </motion.span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mt-4 text-white leading-tight">
            Class Routine & Examination Result
          </h2>
          <p className="text-gray-400 mt-4 text-sm md:text-base max-w-2xl mx-auto">
            Access your academic information, download class routines, and check examination results
          </p>
        </motion.div>

        {/* Tab Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-10"
        >
          <div className="bg-[#1A1F2E] p-1.5 rounded-2xl border border-gray-700 flex gap-2" role="tablist">
            <button
              onClick={() => handleTabChange("result")}
              role="tab"
              aria-selected={activeTab === "result"}
              aria-controls="result-panel"
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === "result" 
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Award size={16} /> 
              <span className="hidden sm:inline">Search Result</span>
              <span className="sm:hidden">Result</span>
            </button>
            <button
              onClick={() => handleTabChange("routine")}
              role="tab"
              aria-selected={activeTab === "routine"}
              aria-controls="routine-panel"
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === "routine" 
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Calendar size={16} /> 
              <span className="hidden sm:inline">Class Routine</span>
              <span className="sm:hidden">Routine</span>
            </button>
          </div>
        </motion.div>

        {/* Content Area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#151A24] border border-gray-700/60 rounded-3xl p-6 md:p-8"
              role="tabpanel"
              id={`${activeTab}-panel`}
            >
              {activeTab === "result" ? (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <ResultSearchForm onSearch={handleSearchResult} />
                  
                  <AnimatePresence>
                    {showResult && resultData && (
                      <ResultDisplay 
                        result={resultData} 
                        onClose={() => setShowResult(false)} 
                      />
                    )}
                  </AnimatePresence>

                  {!showResult && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mt-8 text-center"
                    >
                      <TrendingUp size={48} className="mx-auto text-gray-600 mb-3" />
                      <p className="text-gray-400 text-sm">
                        Enter your roll number to view your examination results
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">Available Class Routines</h3>
                      <p className="text-sm text-gray-400">Download routine PDF files for your class</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <CheckCircle2 size={16} className="text-emerald-400" />
                      Updated regularly
                    </div>
                  </div>
                  <RoutineList />
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}