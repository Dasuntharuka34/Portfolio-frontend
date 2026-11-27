'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { 
  ArrowRight, 
  ExternalLink, 
  Send, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  ChevronUp, 
  Code2, 
  Briefcase, 
  User, 
  Wrench, 
  Mail, 
  GraduationCap, 
  Heart,
  Github,
  Linkedin,
  FileDown,
  Terminal,
  Layers,
  Sparkles,
  Calendar,
  Award,
  Rocket,
  GitBranch,
  GitPullRequest,
  Quote,
  Star,
  Copy,
  MessageCircle,
  X,
  Eye
} from 'lucide-react';
import WhatsappIcon from '@/components/icons/WhatsappIcon';

// Skills grouped by categories
const skillCategories = [
  {
    title: 'Frontend Development',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5/CSS3', 'Laravel'],
    borderColor: 'border-blue-500/20'
  },
  {
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Serverless Functions', 'Authentication'],
    borderColor: 'border-indigo-500/20'
  },
  {
    title: 'Programming Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL', 'C/C++'],
    borderColor: 'border-sky-500/20'
  },
  {
    title: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'Docker', 'MongoDB', 'Vercel', 'Postman', 'ESLint', 'Vite'],
    borderColor: 'border-cyan-500/20'
  },
];

// Projects data
const projects = [
  {
    title: 'Document Tracking System',
    description: 'A full-stack application built to solve inefficient manual document processing. Centralized platform for secure document submission, automated routing, and real-time tracking through configurable multi-step approval workflows.',
    link: 'https://find-my-docs-frontend.vercel.app',
    github: 'https://github.com/dasuntharuka34',
    technologies: ['React', 'Node.js', 'MongoDB', 'Vercel', 'REST API'],
    badge: 'Full Stack',
    accent: 'from-blue-600/10 via-cyan-500/5 to-transparent',
    borderHover: 'hover:border-blue-500/50'
  },
  {
    title: 'Realtime Task Management System',
    description: 'A high-performance Kanban Task Management System built for seamless team collaboration. Features interactive cards with real-time state synchronization across all connected clients instantaneously.',
    link: 'https://realtime-task-management-system-fro.vercel.app',
    github: 'https://github.com/dasuntharuka34',
    technologies: ['React', 'Node.js', 'MongoDB', 'Vercel', 'Tailwind CSS'],
    badge: 'Real-time App',
    accent: 'from-indigo-600/10 via-blue-500/5 to-transparent',
    borderHover: 'hover:border-indigo-500/50'
  },
  {
    title: 'AI Resume Optimizer',
    description: 'A cutting-edge full-stack application that leverages artificial intelligence to parse, analyze, and optimize resumes against job descriptions with personalized feedback and metric suggestions.',
    link: 'https://resume-optimizer-client.vercel.app/',
    github: 'https://github.com/dasuntharuka34',
    technologies: ['React', 'Node.js', 'MongoDB', 'OpenAI API', 'Tailwind CSS', 'Vite'],
    badge: 'AI Powered',
    accent: 'from-cyan-600/10 via-indigo-500/5 to-transparent',
    borderHover: 'hover:border-cyan-500/50'
  },
];

type SubmissionStatus = null | 'submitting' | 'success' | 'error';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [isMounted, setIsMounted] = useState(false);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('dasuntharuka34@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Typewriter effect titles
  const roles = [
    'Full-Stack Developer',
    'React & Next.js Specialist',
    'Software Engineer',
    'Problem Solver'
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentFullText.length) {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmissionStatus('submitting');
    try {
      const response = await fetch('https://portfolio-backend-xi-plum.vercel.app/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmissionStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmissionStatus('error');
      }
    } catch (error) {
      console.error('Contact submission error:', error);
      setSubmissionStatus('error');
    }
  };

  return (
    <div className="bg-background font-sans text-foreground min-h-screen flex flex-col relative selection:bg-blue-600/20 selection:text-blue-600">
      <Header />

      {/* Dynamic Interactive Mouse Spotlight Glow Follower */}
      {isMounted && (
        <div 
          className="fixed pointer-events-none transition-opacity duration-300 z-30 hidden md:block"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, rgba(99, 102, 241, 0.08) 35%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
      )}

      {/* Background Decorative Glow Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '4s' }} />
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-28 md:space-y-36">
        {/* ==================== HERO SECTION ==================== */}
        <section id="hero" className="pt-12 sm:pt-20 pb-8">
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-16">
            <div className="md:w-3/5 text-center md:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping inline-block" />
                Available for full-time roles & projects
              </div>
              
              <div>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
                  Hi, I&apos;m <span className="gradient-text">Dasun Tharuka</span>
                </h1>
                
                {/* Dynamic Typewriter Heading */}
                <div className="h-10 sm:h-12 flex items-center justify-center md:justify-start gap-2 mt-2">
                  <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground/85">
                    I build as a
                  </span>
                  <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-blue-600 border-r-2 border-blue-600 pr-1 animate-pulse">
                    {displayText}
                  </span>
                </div>
              </div>
              
              <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl leading-relaxed">
                A passionate <span className="text-blue-600 font-semibold">Computer Science Graduate & Software Developer</span> crafting modern, high-performance web applications, interactive user experiences, and robust full-stack software solutions.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
                <a
                  href="#projects"
                  className="group inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/25 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-foreground/15 text-base font-semibold rounded-xl text-foreground hover:text-blue-600 bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  Get in Touch
                </a>
                <button
                  onClick={() => setIsCvModalOpen(true)}
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl border border-blue-500/30 text-base font-semibold text-blue-600 bg-blue-500/5 hover:bg-blue-500/15 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer gap-2"
                >
                  <Eye size={18} />
                  View & Download CV
                </button>
              </div>

              {/* Social Quick Links */}
              <div className="pt-2 flex items-center justify-center md:justify-start gap-3 text-foreground/70">
                <a 
                  href="https://github.com/dasuntharuka34" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="GitHub" 
                  className="p-2.5 rounded-xl border border-foreground/10 hover:border-blue-500/40 hover:text-blue-600 hover:bg-blue-500/5 transition-all duration-300 hover:-translate-y-1"
                >
                  <Github size={20} />
                </a>
                <a 
                  href="https://linkedin.com/in/dasun-tharuka-2b1399298" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="LinkedIn" 
                  className="p-2.5 rounded-xl border border-foreground/10 hover:border-blue-500/40 hover:text-blue-600 hover:bg-blue-500/5 transition-all duration-300 hover:-translate-y-1"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="mailto:dasuntharuka34@gmail.com" 
                  aria-label="Email" 
                  className="p-2.5 rounded-xl border border-foreground/10 hover:border-blue-500/40 hover:text-blue-600 hover:bg-blue-500/5 transition-all duration-300 hover:-translate-y-1"
                >
                  <Mail size={20} />
                </a>
                <a 
                  href="https://wa.me/94701395508" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="WhatsApp" 
                  className="p-2.5 rounded-xl border border-foreground/10 hover:border-blue-500/40 hover:text-blue-600 hover:bg-blue-500/5 transition-all duration-300 hover:-translate-y-1"
                >
                  <WhatsappIcon size={20} />
                </a>
              </div>
            </div>

            {/* Profile Avatar with Floating & Glow Animation */}
            <div className="md:w-2/5 flex flex-col items-center justify-center">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur-xl opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-glow" />
                <div className="relative animate-float">
                  <Image
                    src="/images/profilePicture2.jpeg"
                    alt="Dasun Tharuka Profile"
                    width={300}
                    height={300}
                    className="rounded-full border-4 border-background shadow-2xl object-cover ring-4 ring-blue-600/40"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar & Interactive Terminal */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Quick Metrics Cards */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-background/70 border border-foreground/10 backdrop-blur-md shadow-sm text-center flex flex-col justify-center hover:border-blue-500/40 transition-colors">
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">3+</div>
                <div className="text-xs sm:text-sm font-medium text-foreground/70 mt-1">Featured Projects</div>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-background/70 border border-foreground/10 backdrop-blur-md shadow-sm text-center flex flex-col justify-center hover:border-blue-500/40 transition-colors">
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">10+</div>
                <div className="text-xs sm:text-sm font-medium text-foreground/70 mt-1">Tech Stack Skills</div>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-background/70 border border-foreground/10 backdrop-blur-md shadow-sm text-center flex flex-col justify-center hover:border-blue-500/40 transition-colors">
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">BSc</div>
                <div className="text-xs sm:text-sm font-medium text-foreground/70 mt-1">CS Graduate</div>
              </div>
            </div>

            {/* Interactive Developer Terminal Widget */}
            <div className="lg:col-span-7 bg-[#111827] text-gray-100 rounded-2xl overflow-hidden shadow-xl border border-gray-800 font-mono text-xs sm:text-sm">
              <div className="bg-[#1f2937] px-4 py-3 flex items-center justify-between border-b border-gray-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/90 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/90 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/90 inline-block" />
                  <span className="ml-2 text-xs text-gray-400 font-sans">dasun@developer: ~</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-sans">
                  <Terminal size={14} />
                  <span>bash</span>
                </div>
              </div>
              <div className="p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-gray-400">
                  <span className="text-green-400">$</span>
                  <span>dasun.details</span>
                </div>
                <div className="text-gray-300 pl-4 border-l-2 border-blue-500/30 space-y-1">
                  <div><span className="text-blue-400">role:</span> &quot;Full-Stack Software Engineer&quot;,</div>
                  <div><span className="text-blue-400">education:</span> &quot;BSc in Computer Science (Graduate)&quot;,</div>
                  <div><span className="text-blue-400">focus:</span> [&quot;React&quot;, &quot;Next.js&quot;, &quot;Node.js&quot;, &quot;TypeScript&quot;, &quot;Scalable APIs&quot;],</div>
                  <div><span className="text-blue-400">hireable:</span> <span className="text-emerald-400 font-semibold">true</span></div>
                </div>
                <div className="flex items-center gap-2 text-gray-400 pt-1">
                  <span className="text-green-400">$</span>
                  <span className="text-gray-300">echo &quot;Ready to build high impact software!&quot;</span>
                  <span className="w-2 h-4 bg-blue-500 inline-block animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== ABOUT ME SECTION ==================== */}
        <section id="about" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-blue-600 font-bold uppercase tracking-wider text-xs">
              <User size={16} />
              About Me
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              My Journey & Passion
            </h2>
            <p className="text-foreground/70 text-base sm:text-lg">
              A glimpse into what drives me as a computer science graduate and software developer.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Visual Highlights */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-background/70 backdrop-blur-md border border-foreground/10 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:border-blue-500/30">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-600">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">BSc Graduate</h3>
                    <p className="text-foreground/70 text-sm">
                      BSc in Computer Science. Strong foundation in algorithms, software architecture, modern web technologies, and systems engineering.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-background/70 backdrop-blur-md border border-foreground/10 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:border-indigo-500/30">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600">
                    <Code2 size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Full-Stack Passion</h3>
                    <p className="text-foreground/70 text-sm">
                      Building end-to-end applications with clean architectures, responsive frontend designs, and scalable API backend systems.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-background/70 backdrop-blur-md border border-foreground/10 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:border-cyan-500/30">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-600">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Continuous Learner</h3>
                    <p className="text-foreground/70 text-sm">
                      Passionate about exploring modern stacks, AI advancements, open-source development, and emerging web innovations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Narrative Description */}
            <div className="lg:col-span-7 bg-background/50 border border-foreground/10 rounded-3xl p-8 sm:p-10 space-y-5 text-foreground/80 leading-relaxed text-base sm:text-lg">
              <p>
                Hello! I&apos;m <span className="font-bold text-foreground">Dasun Tharuka</span>. My journey into programming ignited with a simple &quot;Hello, World!&quot; and quickly developed into a deep dedication to creating solutions that address real challenges.
              </p>
              <p>
                I specialize in modern JavaScript and TypeScript ecosystems, leveraging frameworks like <span className="text-blue-600 font-semibold">React</span> and <span className="text-blue-600 font-semibold">Next.js</span> for crafting fluid, accessible user interfaces, alongside <span className="text-blue-600 font-semibold">Node.js</span> and database systems for reliable server-side engineering.
              </p>
              <p>
                Beyond writing code, I value clean architecture, maintainable software design, and enjoyable user experiences. Whether collaborating with cross-functional teams or tackling standalone engineering hurdles, I constantly strive to deliver high-quality results.
              </p>
            </div>
          </div>

          {/* Education & Experience Timeline */}
          <div className="mt-16">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold tracking-tight inline-flex items-center gap-2">
                <Rocket className="text-blue-600" size={24} />
                My Growth & Milestones
              </h3>
              <p className="text-foreground/70 text-sm mt-1">Key educational and project engineering milestones in my tech journey.</p>
            </div>

            <div className="relative border-l-2 border-blue-500/30 ml-4 md:ml-32 space-y-8 pl-6 sm:pl-8">
              {/* Timeline Item 1 */}
              <div className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-background group-hover:scale-125 transition-transform" />
                <div className="bg-background/80 border border-foreground/10 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-blue-500/40 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-600 inline-flex items-center gap-1">
                      <GraduationCap size={14} /> Education
                    </span>
                    <span className="text-xs text-foreground/60 inline-flex items-center gap-1">
                      <Calendar size={13} /> Completed
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-foreground">BSc in Computer Science</h4>
                  <p className="text-sm font-medium text-blue-600 mb-2">University / Higher Education</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Graduated with a comprehensive foundation in Software Engineering, Data Structures & Algorithms, Object-Oriented Design, Database Systems, and Cloud Computing.
                  </p>
                </div>
              </div>

              {/* Timeline Item 2 */}
              <div className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-background group-hover:scale-125 transition-transform" />
                <div className="bg-background/80 border border-foreground/10 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-indigo-500/40 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-600 inline-flex items-center gap-1">
                      <Rocket size={14} /> Engineering
                    </span>
                    <span className="text-xs text-foreground/60 inline-flex items-center gap-1">
                      <Calendar size={13} /> Milestone Project
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-foreground">Real-Time Kanban & Collaborative Systems</h4>
                  <p className="text-sm font-medium text-indigo-600 mb-2">Full-Stack Realtime Engineering</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Architected and deployed full-stack real-time collaboration applications utilizing WebSockets, state synchronization, and scalable React + Node.js pipelines.
                  </p>
                </div>
              </div>

              {/* Timeline Item 3 */}
              <div className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-cyan-600 ring-4 ring-background group-hover:scale-125 transition-transform" />
                <div className="bg-background/80 border border-foreground/10 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-cyan-500/40 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-600 inline-flex items-center gap-1">
                      <Award size={14} /> AI & Innovation
                    </span>
                    <span className="text-xs text-foreground/60 inline-flex items-center gap-1">
                      <Calendar size={13} /> Milestone Project
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-foreground">AI Application Development</h4>
                  <p className="text-sm font-medium text-cyan-600 mb-2">LLM Integrations & Document Processing</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Designed and launched AI-driven tools integrating OpenAI, Gemini, and Groq APIs to solve unstructured data analysis and resume enhancement workflows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SKILLS & TECHNOLOGIES SECTION ==================== */}
        <section id="skills" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-blue-600 font-bold uppercase tracking-wider text-xs">
              <Wrench size={16} />
              Skills & Expertise
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Technologies & Tools
            </h2>
            <p className="text-foreground/70 text-base sm:text-lg">
              Core technologies and tools I frequently employ across development workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {skillCategories.map((cat) => (
              <div 
                key={cat.title} 
                className={`bg-background/80 border ${cat.borderColor} rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2.5 h-8 bg-blue-600 rounded-full" />
                  <h3 className="text-xl font-bold">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl bg-foreground/5 hover:bg-blue-600 hover:text-white border border-foreground/10 hover:border-blue-600 transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== PROJECTS SECTION ==================== */}
        <section id="projects" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-blue-600 font-bold uppercase tracking-wider text-xs">
              <Briefcase size={16} />
              Portfolio Work
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Featured Projects
            </h2>
            <p className="text-foreground/70 text-base sm:text-lg">
              A selection of recent projects built with modern web technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project.title} 
                className={`group flex flex-col justify-between bg-background border border-foreground/10 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden ${project.borderHover}`}
              >
                {/* Subtle Card Accent Gradient */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${project.accent}`} />
                <div className={`absolute -top-16 -right-16 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none bg-gradient-to-br ${project.accent}`} />

                <div>
                  {/* Browser Mockup Top Bar */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-foreground/10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                    </div>
                    <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-full bg-blue-500/10 text-blue-600 border border-blue-500/20">
                      {project.badge}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-foreground/70 text-sm leading-relaxed mb-6 line-clamp-4">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech} 
                        className="text-xs px-2.5 py-1 rounded-md bg-foreground/5 text-foreground/80 font-medium group-hover:bg-foreground/10 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Dual Action Buttons (Live Demo & Source Code) */}
                  <div className="flex items-center justify-between pt-3 border-t border-foreground/10">
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 transition-all group-hover:gap-2"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={15} className="transition-transform group-hover:translate-x-0.5" />
                    </a>

                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/70 hover:text-foreground p-1.5 rounded-lg hover:bg-foreground/5 transition-colors"
                      title="View GitHub Repository"
                    >
                      <Github size={15} />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== CONTACT SECTION ==================== */}
        <section id="contact" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-blue-600 font-bold uppercase tracking-wider text-xs">
              <Mail size={16} />
              Let&apos;s Connect
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Get In Touch
            </h2>
            <p className="text-foreground/70 text-base sm:text-lg">
              Have a question, an opportunity, or want to collaborate? Send me a message below.
            </p>
          </div>

          {/* Quick Communication Channels */}
          <div className="max-w-2xl mx-auto mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* One-Click Copy Email Card */}
            <button
              onClick={copyEmailToClipboard}
              className="group p-4 rounded-2xl bg-background/80 border border-foreground/10 hover:border-blue-500/40 text-left transition-all duration-300 hover:shadow-md flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 group-hover:scale-110 transition-transform">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs text-foreground/60 font-medium">Email Address</div>
                  <div className="text-sm font-bold text-foreground">dasuntharuka34@gmail.com</div>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-foreground/5 text-foreground/60 group-hover:text-blue-600 transition-colors">
                {copiedEmail ? <CheckCircle size={17} className="text-green-500" /> : <Copy size={17} />}
              </div>
            </button>

            {/* Direct WhatsApp Message Card */}
            <a
              href="https://wa.me/94701395508"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-2xl bg-background/80 border border-foreground/10 hover:border-emerald-500/40 text-left transition-all duration-300 hover:shadow-md flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 group-hover:scale-110 transition-transform">
                  <WhatsappIcon size={20} />
                </div>
                <div>
                  <div className="text-xs text-foreground/60 font-medium">Fast Response</div>
                  <div className="text-sm font-bold text-foreground">Chat on WhatsApp</div>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-foreground/5 text-foreground/60 group-hover:text-emerald-600 transition-colors">
                <ExternalLink size={17} />
              </div>
            </a>
          </div>

          <div className="max-w-2xl mx-auto bg-background/80 border border-foreground/10 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-lg">
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-foreground/90 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-foreground/20 bg-background/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-foreground/90 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-foreground/20 bg-background/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-foreground/90 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-xl border border-foreground/20 bg-background/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                />
              </div>

              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={submissionStatus === 'submitting'}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 shadow-lg shadow-blue-600/25 transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  {submissionStatus === 'submitting' ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </button>
              </div>

              {submissionStatus === 'success' && (
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-600 flex items-center justify-center gap-2">
                  <CheckCircle size={18} />
                  <span>Thank you! Your message has been sent successfully.</span>
                </div>
              )}

              {submissionStatus === 'error' && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 flex items-center justify-center gap-2">
                  <AlertCircle size={18} />
                  <span>Something went wrong. Please try again or reach out directly via email.</span>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 p-3 rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700 hover:scale-110 active:scale-90 transition-all duration-300 z-40 border border-white/20 animate-fade-in"
        >
          <ChevronUp size={22} />
        </button>
      )}

      {/* ==================== INTERACTIVE IN-PAGE CV PREVIEW MODAL ==================== */}
      {isCvModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div 
            className="bg-background border border-foreground/15 rounded-3xl max-w-4xl w-full h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-scale-up"
            role="dialog"
            aria-modal="true"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-foreground/10 flex items-center justify-between bg-foreground/[0.02]">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600">
                  <FileDown size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">Curriculum Vitae (CV)</h3>
                  <p className="text-xs text-foreground/60">Dasun Tharuka &bull; CV.pdf Preview</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/CV.pdf"
                  download="Dasun_Tharuka_CV.pdf"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition cursor-pointer"
                >
                  <FileDown size={15} />
                  Download PDF
                </a>
                <button
                  onClick={() => setIsCvModalOpen(false)}
                  className="p-2 rounded-xl text-foreground/60 hover:text-foreground hover:bg-foreground/5 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Mobile Helper Banner */}
            <div className="sm:hidden px-4 py-2 bg-blue-500/10 border-b border-blue-500/20 flex items-center justify-between text-xs text-blue-600 font-medium">
              <span>Mobile preview shows Page 1</span>
              <a
                href="/CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold underline"
              >
                View all pages <ExternalLink size={12} />
              </a>
            </div>

            {/* Modal Body: High Quality Embedded PDF Viewer */}
            <div className="flex-grow w-full bg-foreground/[0.04] relative overflow-y-auto">
              <object
                data="/CV.pdf"
                type="application/pdf"
                className="w-full h-full min-h-[60vh] sm:min-h-full border-none"
              >
                <iframe
                  src="/CV.pdf"
                  className="w-full h-full min-h-[60vh] sm:min-h-full border-none"
                  title="Dasun Tharuka CV Preview"
                >
                  <div className="p-8 text-center space-y-4">
                    <p className="text-sm text-foreground/80">Your browser doesn&apos;t support direct PDF embedding.</p>
                    <a
                      href="/CV.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm"
                    >
                      <ExternalLink size={16} /> Open PDF in New Tab
                    </a>
                  </div>
                </iframe>
              </object>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-foreground/10 flex items-center justify-between bg-foreground/[0.02]">
              <span className="text-xs text-foreground/60">Official Resume of Dasun Tharuka</span>
              <div className="flex items-center gap-2">
                <a
                  href="/CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex sm:hidden items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-blue-600 text-white"
                >
                  <ExternalLink size={14} /> Open Full PDF
                </a>
                <a
                  href="/CV.pdf"
                  download="Dasun_Tharuka_CV.pdf"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition cursor-pointer"
                >
                  <FileDown size={15} />
                  Download PDF
                </a>
                <button
                  onClick={() => setIsCvModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-xl border border-foreground/15 hover:bg-foreground/5 transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

