"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  motion,
  useInView,
  AnimatePresence,
} from "framer-motion";
import {
  Search,
  Menu,
  X,
  ArrowRight,
  TrendingUp,
  Globe,
  Clock,
  ChevronLeft,
  ChevronRight,
  Star,
  Zap,
  Shield,
  Eye,
  Users,
  BookOpen,
  Bell,
  Play,
} from "lucide-react";
import Link from "next/link";


// ─────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────

const mockStats = [
  { value: "50M+",  label: "Daily Reads",       icon: "📖", sub: "articles consumed daily"  },
  { value: "1,200+",label: "Breaking Updates",  icon: "⚡", sub: "fresh stories every hour" },
  { value: "180+",  label: "Countries Covered", icon: "🌍", sub: "true global news network"  },
  { value: "500K+", label: "Trusted Readers",   icon: "👥", sub: "and growing fast"          },
];

const mockNews = [
  { id:1, category:"Technology", headline:"AI Models Now Outperform Human Experts in Complex Reasoning Tasks",   snippet:"Researchers confirm breakthrough in multi-step logical inference, reshaping industry expectations.",               time:"4 min read", accent:"#E8A020" },
  { id:2, category:"Finance",    headline:"Global Markets Surge as Central Banks Signal Historic Policy Shift",  snippet:"Investors respond positively as major economies hint at coordinated rate adjustments.",                       time:"6 min read", accent:"#2D7DD2" },
  { id:3, category:"Science",    headline:"Deep Ocean Ecosystems Found Far More Complex Than Ever Believed",     snippet:"Marine biologists uncover thousands of undocumented species in new deep-sea expeditions.",                  time:"5 min read", accent:"#1BAD6F" },
  { id:4, category:"Politics",   headline:"Historic Climate Accord Ratified by 120 Nations in Record Time",     snippet:"Unprecedented international cooperation marks turning point in global environmental policy.",              time:"8 min read", accent:"#E85D4A" },
  { id:5, category:"Health",     headline:"Breakthrough Therapy Shows 94% Success Rate in Rare Disease Trials", snippet:"Clinical trials for the novel gene-editing treatment exceed all projected benchmarks.",                    time:"7 min read", accent:"#9C59D1" },
  { id:6, category:"Space",      headline:"Next-Gen Telescope Captures Clearest Image of Distant Galaxy Yet",   snippet:"The landmark imagery reveals previously undetectable stellar formation patterns.",                        time:"5 min read", accent:"#2D7DD2" },
  { id:7, category:"Business",   headline:"Electric Vehicle Adoption Hits Record 45% Market Share in Q1",      snippet:"Consumer demand accelerates as charging infrastructure expands across all continents.",                    time:"4 min read", accent:"#1BAD6F" },
  { id:8, category:"Culture",    headline:"Independent Art Scene Disrupts Traditional Gallery Market Worldwide", snippet:"Digital platforms enable emerging artists to bypass conventional gatekeepers entirely.",                  time:"6 min read", accent:"#E8A020" },
];

const mockTestimonials = [
  { name:"Sarah Mitchell", role:"Senior Journalist, Atlantic Weekly",          text:"NewsCTL has completely transformed how I track breaking developments. The speed and accuracy is simply unmatched. I rely on it every single day.",         rating:5, initials:"SM", hue:220 },
  { name:"David Chen",     role:"Policy Analyst, Think Forward Institute",     text:"The category depth is exceptional. From economics to environmental policy, I find precisely what I need without sifting through noise.",                    rating:5, initials:"DC", hue:165 },
  { name:"Priya Nair",     role:"Media Strategist & Founder",                  text:"Finally, a news platform that respects your intelligence. Clean, fast, credible — NewsCTL feels like it was built by people who actually read the news.",  rating:5, initials:"PN", hue:280 },
  { name:"Marcus Webb",    role:"Editor-in-Chief, The Global Brief",           text:"I recommend NewsCTL to every journalist I mentor. The editorial quality and source diversity are genuinely impressive for a digital-first platform.",       rating:5, initials:"MW", hue:30  },
  { name:"Aisha Okonkwo",  role:"International Affairs Correspondent",         text:"Global coverage that actually feels global. NewsCTL covers stories other outlets miss, with context that makes the news actually useful.",                  rating:5, initials:"AO", hue:140 },
  { name:"James Holbrook", role:"Digital News Consultant",                     text:"The UX is what gets me. It's not just functional — it's genuinely a pleasure to use. A rare thing in the news industry.",                                  rating:5, initials:"JH", hue:200 },
];

const mockBrands = [
  "Reuters Wire","Global Press","MediaTech","InfoStream","NewsNexus",
  "DataPulse","StoryLab","PressNet","EditorialAI","TrendWatch","FactBase","WorldDesk",
];

const mockProcess = [
  { step:"01", title:"Discover",       icon:"🔍", desc:"Browse our curated feed of the latest breaking stories from verified global sources, refreshed every few minutes." },
  { step:"02", title:"Explore",        icon:"🗂️", desc:"Dive into 500+ categories spanning politics, science, finance, culture, and more — organized for your reading style."   },
  { step:"03", title:"Read",           icon:"📰", desc:"Experience clean, distraction-free editorial layouts with rich context, related stories, and expert commentary."        },
  { step:"04", title:"Stay Informed",  icon:"🔔", desc:"Set smart alerts, save stories, and build a personalized news digest that evolves with your interests over time."       },
];

const mockFeatures = [
  { icon:<Zap   size={16}/>, title:"Real-Time Updates",   desc:"Breaking news surfaces within minutes. Stay ahead of every development." },
  { icon:<Shield size={16}/>, title:"Verified Sources",    desc:"Every story traced to credentialed outlets. No speculation presented as fact." },
  { icon:<Globe  size={16}/>, title:"Global Coverage",     desc:"180+ countries, 40+ languages — the world's news, without borders." },
  { icon:<Eye    size={16}/>, title:"Editorial Curation",  desc:"Human editors surface what matters, not just what's trending." },
  { icon:<Users  size={16}/>, title:"Reader Community",    desc:"Half a million readers who value quality reporting and thoughtful perspective." },
  { icon:<BookOpen size={16}/>, title:"Deep Reads",        desc:"Long-form analysis, investigative features, and expert commentary for every story." },
];

// ─────────────────────────────────────────────────────────────
// ANIMATION VARIANTS
// ─────────────────────────────────────────────────────────────

const fadeUp = {
  hidden:  { opacity:0, y:36 },
  visible: { opacity:1, y:0, transition:{ duration:0.72, ease:[0.22,1,0.36,1] as const } },
};
const stagger = {
  visible: { transition:{ staggerChildren:0.11 } },
};

// ─────────────────────────────────────────────────────────────
// HOOK
// ─────────────────────────────────────────────────────────────

function useScrollAnim() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once:true, margin:"-80px" });
  return { ref, isInView };
}

// ─────────────────────────────────────────────────────────────
// HEADER
// ─────────────────────────────────────────────────────────────

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const nav = ["Home","Latest","Trending","Categories","Contact"];

  return (
    <motion.header
      initial={{ y:-80, opacity:0 }}
      animate={{ y:0,   opacity:1 }}
      transition={{ duration:0.65, ease:[0.22,1,0.36,1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">

        {/* Logo */}
        <div className="flex items-center gap-2.5 select-none">
          <span className="text-2xl font-black tracking-tight" style={{ fontFamily:"'Newsreader',Georgia,serif", color:"#111827" }}>
            News<span style={{ color:"#E8A020" }}>CTL</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-red-200 bg-red-50">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">Live</span>
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {nav.map(l => (
            <button key={l} className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all">
<Link href={"/"}> {l}</Link>
            </button>
          ))}
        </nav>

        {/* Right */}
        <div className="hidden lg:flex items-center gap-2">
          <button className="p-2.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all">
            <Search size={17} />
          </button>
       <Link href={"/register"}>   <button className="px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-all hover:shadow-lg hover:shadow-gray-900/20 hover:-translate-y-px">
 Register
          </button></Link>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-all" onClick={() => setOpen(o => !o)}>
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity:0, height:0 }}
            animate={{ opacity:1, height:"auto" }}
            exit={{   opacity:0, height:0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {nav.map(l => (
                <button key={l} className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl transition-all">
                  {l}
                </button>
              ))}
              <div className="pt-2">
           <Link href={"/register"}> <button className="w-full py-3 bg-gray-900 text-white text-sm font-semibold rounded-xl">register</button></Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// ─────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────

function FloatCard({ delay=0, rotate=0, className="", children }: { delay?:number; rotate?:number; className?:string; children:React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity:0, y:24, rotate }}
      animate={{ opacity:1, y:0,  rotate }}
      transition={{ delay, duration:0.75, ease:[0.22,1,0.36,1] }}
      className={className}
    >
      <motion.div animate={{ y:[0,-7,0] }} transition={{ duration:4, repeat:Infinity, ease:"easeInOut", delay }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white pt-16">

      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 -right-48 w-[700px] h-[700px] rounded-full" style={{ background:"radial-gradient(circle, rgba(232,160,32,0.07) 0%, transparent 65%)" }} />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full" style={{ background:"radial-gradient(circle, rgba(26,43,74,0.05) 0%, transparent 65%)" }} />
        {/* Dot grid */}
        <div className="absolute inset-0" style={{
          backgroundImage:"radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize:"36px 36px",
          opacity:0.5,
        }}/>
        {/* Rings */}
        <div className="absolute top-1/2 right-[22%] -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-gray-200/70" />
        <div className="absolute top-1/2 right-[22%] -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-gray-100" />
        <div className="absolute top-1/2 right-[22%] -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-gray-100/50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-center min-h-[calc(100vh-80px)] py-12">

          {/* ── Left content ── */}
          <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-7">

            {/* Live badge */}
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-red-50 border border-red-100 rounded-full">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[11px] font-bold text-red-600 uppercase tracking-widest">Live Coverage · Updated every minute</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.04] tracking-tight text-gray-900"
              style={{ fontFamily:"'Newsreader',Georgia,serif" }}
            >
              Breaking News,<br/>
              <span style={{ color:"#E8A020" }}>Delivered</span><br/>
              Instantly.
            </motion.h1>

            {/* Sub */}
            <motion.p variants={fadeUp} className="text-lg text-gray-500 leading-relaxed max-w-md">
              NewsCTL is the modern news platform trusted by half a million readers — fast, verified, and editorially curated, from breaking events to deep features.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-2 px-6 py-3.5 bg-gray-900 text-white font-semibold text-sm rounded-xl hover:bg-gray-800 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gray-900/25">
                Explore News <ArrowRight size={15}/>
              </button>
              <button className="inline-flex items-center gap-2 px-6 py-3.5 border-2 border-gray-200 text-gray-700 font-semibold text-sm rounded-xl hover:border-gray-900 hover:text-gray-900 transition-all">
                <TrendingUp size={15}/> Trending Now
              </button>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={fadeUp} className="flex items-center gap-5 pt-1">
              <div className="flex -space-x-2.5">
                {[220,165,280,30].map((hue,i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-[2.5px] border-white flex items-center justify-center text-[10px] font-black text-white" style={{ background:`hsl(${hue},48%,42%)` }}>
                    {["SM","DC","PN","AO"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {Array.from({length:5}).map((_,i)=><Star key={i} size={12} className="text-yellow-400 fill-yellow-400"/>)}
                </div>
                <p className="text-xs text-gray-400">Trusted by <strong className="text-gray-700">500K+</strong> readers worldwide</p>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right visual ── */}
          <div className="relative hidden lg:flex items-center justify-center h-[620px]">

            {/* Slow rotating dashed ring */}
            <div className="absolute w-[500px] h-[500px] rounded-full border border-dashed border-gray-200/80"
              style={{ animation:"spin 40s linear infinite", top:"50%", left:"50%", marginTop:"-250px", marginLeft:"-250px" }} />

            {/* Main featured card */}
            <motion.div
              initial={{ opacity:0, scale:0.88, y:28 }}
              animate={{ opacity:1, scale:1,    y:0  }}
              transition={{ delay:0.35, duration:0.8, ease:[0.22,1,0.36,1] }}
              className="absolute bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 w-80 z-20"
              style={{ top:"50%", left:"42%", transform:"translate(-50%,-50%)" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-0.5 bg-red-100 text-red-600 text-[10px] font-black rounded-full uppercase tracking-wide">Breaking</span>
                <span className="text-xs text-gray-400">2 min ago</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2">
                Global Leaders Convene for Emergency Climate Summit in Geneva
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Nations representing 80% of global emissions gather in an unprecedented emergency session to revise carbon targets...
              </p>
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400">5 min read</span>
                <button className="text-xs font-bold text-gray-900 hover:underline">Read more →</button>
              </div>
            </motion.div>

            {/* Floating category chips */}
            <FloatCard delay={0.55} className="absolute top-14 right-10 z-30">
              <div className="flex gap-1.5">
                {["Tech","Finance","Science"].map(c => (
                  <span key={c} className="px-3 py-1 bg-gray-900 text-white text-[10px] font-bold rounded-full">{c}</span>
                ))}
              </div>
            </FloatCard>

            {/* Stories today chip */}
            <FloatCard delay={0.75} className="absolute bottom-28 left-6 z-30">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background:"#FEF3C7" }}>⚡</div>
                <div>
                  <div className="text-sm font-black text-gray-900">1,247</div>
                  <div className="text-[10px] text-gray-400">stories today</div>
                </div>
              </div>
            </FloatCard>

            {/* Live readers chip */}
            <FloatCard delay={0.9} className="absolute top-28 left-10 z-30">
              <div className="bg-gray-900 rounded-2xl shadow-xl px-4 py-3">
                <div className="text-[10px] font-medium text-gray-400">Live readers</div>
                <div className="text-xl font-black text-white">24,891</div>
              </div>
            </FloatCard>

            {/* Second tilted card */}
            <motion.div
              initial={{ opacity:0, scale:0.9 }}
              animate={{ opacity:1, scale:1 }}
              transition={{ delay:0.5, duration:0.8 }}
              className="absolute w-60 bg-white/85 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-4 z-10"
              style={{ top:"24%", right:"4%", transform:"rotate(-5deg)" }}
            >
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full mb-2 inline-block" style={{ background:"#DBEAFE", color:"#1D4ED8" }}>Technology</span>
              <p className="text-xs font-bold text-gray-800 leading-snug">New AI Chip Sets Record-Breaking Performance Benchmark</p>
            </motion.div>

            {/* Third tilted card */}
            <motion.div
              initial={{ opacity:0, scale:0.9 }}
              animate={{ opacity:1, scale:1 }}
              transition={{ delay:0.65, duration:0.8 }}
              className="absolute w-52 bg-white/85 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-4 z-10"
              style={{ bottom:"16%", right:"6%", transform:"rotate(4deg)" }}
            >
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full mb-2 inline-block" style={{ background:"#D1FAE5", color:"#065F46" }}>Science</span>
              <p className="text-xs font-bold text-gray-800 leading-snug">Fusion Energy Milestone Reached in Laboratory Setting</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// STATS
// ─────────────────────────────────────────────────────────────

function Stats() {
  const { ref, isInView } = useScrollAnim();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-20 bg-gray-950 relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full" style={{ background:"radial-gradient(ellipse, rgba(232,160,32,0.06) 0%, transparent 70%)" }}/>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible":"hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {mockStats.map((s,i) => (
            <motion.div key={i} variants={fadeUp}
              whileHover={{ y:-4, transition:{ duration:0.2 } }}
              className="relative p-6 rounded-2xl border border-white/8 bg-white/4 overflow-hidden group cursor-default">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"/>
              <div className="text-3xl mb-4">{s.icon}</div>
              <div className="text-4xl font-black text-white mb-1" style={{ fontFamily:"'Newsreader',Georgia,serif" }}>{s.value}</div>
              <div className="text-sm font-semibold text-gray-300 mb-0.5">{s.label}</div>
              <div className="text-xs text-gray-600">{s.sub}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// ABOUT
// ─────────────────────────────────────────────────────────────

function About() {
  const { ref, isInView } = useScrollAnim();

  const floatingMetrics = [
    { label:"Speed to publish", value:"< 3 min",  pos:"top-[8%]  right-[8%]",  color:"#E8A020" },
    { label:"Countries covered", value:"180+",    pos:"bottom-[8%] left-[6%]", color:"#2D7DD2" },
    { label:"Stories/day",       value:"1.2K+",   pos:"top-[50%] right-[2%]",  color:"#1BAD6F" },
  ];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible":"hidden"}>
            <motion.span variants={fadeUp} className="inline-block px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-4">
              Why NewsCTL
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl lg:text-[2.8rem] font-black text-gray-900 leading-tight mb-5" style={{ fontFamily:"'Newsreader',Georgia,serif" }}>
              The news platform built for the way you think.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 text-base leading-relaxed mb-10">
              In a world saturated with noise, NewsCTL delivers clarity. We built a news experience around speed, depth, and trust — because you deserve better than clickbait and algorithmic chaos.
            </motion.p>
            <motion.div variants={stagger} className="grid sm:grid-cols-2 gap-3">
              {mockFeatures.map((f,i) => (
                <motion.div key={i} variants={fadeUp}
                  className="flex gap-3 p-4 rounded-xl border border-transparent hover:border-gray-100 hover:bg-gray-50 transition-all duration-200 group">
                  <div className="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-amber-500 transition-colors">
                    {f.icon}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900 mb-0.5">{f.title}</div>
                    <div className="text-xs text-gray-500 leading-relaxed">{f.desc}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: decorative orb panel */}
          <motion.div
            initial={{ opacity:0, x:40 }}
            animate={isInView ? { opacity:1, x:0 } : {}}
            transition={{ duration:0.85, ease:[0.22,1,0.36,1] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-[420px] h-[420px]">
              {/* Outer dashed ring */}
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-gray-200"
                style={{ animation:"spin 48s linear infinite" }} />
              {/* Inner ring */}
              <div className="absolute inset-16 rounded-full border border-gray-200"
                style={{ animation:"spin 24s linear infinite reverse" }} />
              {/* Orb */}
              <div className="absolute inset-20 rounded-full shadow-2xl"
                style={{ background:"radial-gradient(circle at 38% 38%, #f5f1ea 0%, #e2d8ca 100%)" }} />
              {/* Center metric */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl font-black text-gray-900" style={{ fontFamily:"'Newsreader',Georgia,serif" }}>99.8%</div>
                  <div className="text-xs font-semibold text-gray-400 mt-1 uppercase tracking-widest">Source Accuracy</div>
                </div>
              </div>
              {/* Floating metric chips */}
              {floatingMetrics.map((m,i) => (
                <motion.div key={i}
                  animate={{ y:[0,-7,0] }}
                  transition={{ duration:3+i, repeat:Infinity, ease:"easeInOut", delay:i*0.6 }}
                  className={`absolute ${m.pos} bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 z-10`}
                >
                  <div className="text-[10px] text-gray-400 font-medium">{m.label}</div>
                  <div className="text-base font-black" style={{ color:m.color }}>{m.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// NEWS SLIDER
// ─────────────────────────────────────────────────────────────

function NewsSlider() {
  const { ref, isInView } = useScrollAnim();
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    sliderRef.current?.scrollBy({ left: dir * 330, behavior:"smooth" });
  };

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible":"hidden"}>
          <motion.div variants={fadeUp} className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 mb-1 block">Latest Stories</span>
              <h2 className="text-4xl font-black text-gray-900" style={{ fontFamily:"'Newsreader',Georgia,serif" }}>Trending Now</h2>
            </div>
            <div className="hidden sm:flex gap-2">
              <button onClick={() => scroll(-1)} className="p-3 rounded-xl border border-gray-200 text-gray-600 hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all">
                <ChevronLeft size={17}/>
              </button>
              <button onClick={() => scroll(1)} className="p-3 rounded-xl border border-gray-200 text-gray-600 hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all">
                <ChevronRight size={17}/>
              </button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity:0 }} animate={isInView ? { opacity:1 } : {}} transition={{ duration:0.55, delay:0.15 }}>
          <div ref={sliderRef} className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory" style={{ scrollbarWidth:"none" }}>
            {mockNews.map((item,i) => (
              <motion.div key={item.id}
                initial={{ opacity:0, x:32 }}
                animate={isInView ? { opacity:1, x:0 } : {}}
                transition={{ delay:i*0.07, duration:0.5 }}
                whileHover={{ y:-6, transition:{ duration:0.2 } }}
                className="flex-shrink-0 w-72 sm:w-80 snap-start"
              >
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                  {/* Accent top bar */}
                  <div className="h-[3px]" style={{ background:item.accent }}/>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2 py-0.5 text-[10px] font-black rounded-full" style={{ background:`${item.accent}1a`, color:item.accent }}>
                        {item.category}
                      </span>
                      <div className="flex items-center gap-1 text-gray-400">
                        <Clock size={10}/>
                        <span className="text-[10px]">{item.time}</span>
                      </div>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2" style={{ display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
                      {item.headline}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed flex-1" style={{ display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
                      {item.snippet}
                    </p>
                    <button className="mt-4 text-xs font-bold text-gray-800 hover:underline flex items-center gap-1 self-start">
                      Read story <ArrowRight size={10}/>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// TESTIMONIALS
// ─────────────────────────────────────────────────────────────

function Testimonials() {
  const { ref, isInView } = useScrollAnim();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible":"hidden"} className="text-center mb-14">
          <motion.span variants={fadeUp} className="text-[10px] font-black uppercase tracking-widest text-amber-600 mb-2 block">Reader Reviews</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-black text-gray-900" style={{ fontFamily:"'Newsreader',Georgia,serif" }}>
            Loved by readers worldwide
          </motion.h2>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible":"hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockTestimonials.map((t,i) => (
            <motion.div key={i} variants={fadeUp}
              whileHover={{ y:-5, transition:{ duration:0.2 } }}
              className="p-6 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 bg-white flex flex-col"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({length:t.rating}).map((_,j)=><Star key={j} size={13} className="text-yellow-400 fill-yellow-400"/>)}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed flex-1 mb-5">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                  style={{ background:`hsl(${t.hue},48%,42%)` }}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">{t.name}</div>
                  <div className="text-[11px] text-gray-400">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// TRUSTED BY (marquee)
// ─────────────────────────────────────────────────────────────

function TrustedBy() {
  const doubled = [...mockBrands, ...mockBrands];

  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center text-[10px] font-black uppercase tracking-widest text-gray-400">Trusted &amp; Featured By</p>
      </div>
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none" style={{ background:"linear-gradient(90deg,#f9fafb,transparent)" }}/>
        <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none" style={{ background:"linear-gradient(270deg,#f9fafb,transparent)" }}/>
        <motion.div
          animate={{ x:["0%","-50%"] }}
          transition={{ duration:22, repeat:Infinity, ease:"linear" }}
          className="flex gap-4 w-max"
        >
          {doubled.map((b,i) => (
            <div key={i} className="flex-shrink-0 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-500 hover:border-gray-400 hover:text-gray-800 transition-all cursor-default whitespace-nowrap">
              {b}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// HOW IT WORKS
// ─────────────────────────────────────────────────────────────

function HowItWorks() {
  const { ref, isInView } = useScrollAnim();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible":"hidden"} className="text-center mb-16">
          <motion.span variants={fadeUp} className="text-[10px] font-black uppercase tracking-widest text-amber-600 mb-2 block">How It Works</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-black text-gray-900" style={{ fontFamily:"'Newsreader',Georgia,serif" }}>
            Stay informed in 4 steps
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-500 mt-4 max-w-xl mx-auto text-base leading-relaxed">
            Getting started with NewsCTL takes seconds. Here&apos;s how thousands of readers integrate it into their daily routine.
          </motion.p>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible":"hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">

          {/* Connector */}
          <div className="hidden lg:block absolute top-[26px] left-[14%] right-[14%] h-px" style={{ background:"linear-gradient(90deg,transparent,#E5E7EB 20%,#E5E7EB 80%,transparent)" }}/>

          {mockProcess.map((p,i) => (
            <motion.div key={i} variants={fadeUp}
              whileHover={{ y:-6, transition:{ duration:0.2 } }}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Icon bubble */}
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-gray-900 flex items-center justify-center text-2xl mb-5 shadow-lg shadow-gray-900/20 group-hover:bg-amber-500 transition-colors duration-300">
                {p.icon}
                {/* Step badge */}
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-[9px] font-black text-gray-900 border-2 border-white">
                  {p.step}
                </div>
              </div>
              <h3 className="text-base font-black text-gray-900 mb-2">{p.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// FINAL CTA
// ─────────────────────────────────────────────────────────────

function FinalCTA() {
  const { ref, isInView } = useScrollAnim();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="relative py-36 overflow-hidden bg-gray-950">

      {/* Concentric glow rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[900,640,400,220].map((size,i) => (
          <div key={i} className="absolute rounded-full border"
            style={{
              width:size, height:size,
              borderColor:`rgba(255,255,255,${0.03 + i*0.015})`,
            }}/>
        ))}
        <div className="absolute w-56 h-56 rounded-full" style={{ background:"radial-gradient(circle, rgba(232,160,32,0.18) 0%, transparent 70%)" }}/>
      </div>

      {/* Top light line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24" style={{ background:"linear-gradient(to bottom,transparent,rgba(232,160,32,0.5))" }}/>
      {/* Bottom light line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24" style={{ background:"linear-gradient(to top,transparent,rgba(232,160,32,0.2))" }}/>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible":"hidden"}>

          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-white/10 rounded-full text-[10px] font-bold text-white/50 uppercase tracking-widest mb-8">
              <Bell size={11}/> Start reading today — it&apos;s free
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="text-5xl lg:text-[4.5rem] font-black text-white leading-[1.04] mb-6" style={{ fontFamily:"'Newsreader',Georgia,serif" }}>
            Never miss what<br/>
            <span style={{ color:"#E8A020" }}>matters most.</span>
          </motion.h2>

          <motion.p variants={fadeUp} className="text-lg text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto">
            Join 500,000 readers who start every day with NewsCTL — the fastest, most trusted way to stay on top of the world&apos;s most important stories.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
            <motion.button
              whileHover={{ y:-3, boxShadow:"0 20px 50px rgba(232,160,32,0.35)" }}
              className="inline-flex items-center gap-2 px-8 py-4 font-bold text-gray-900 text-base rounded-xl transition-all"
              style={{ background:"#E8A020" }}
            >
              Get Free Access <ArrowRight size={17}/>
            </motion.button>
            <button className="inline-flex items-center gap-2 px-8 py-4 border border-white/15 text-white font-semibold text-base rounded-xl hover:bg-white/8 transition-all">
              <Play size={15}/> See How It Works
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────────

export function Footer() {
  const links = ["About","Privacy","Terms","Contact","Careers"];

  return (
    <footer className="bg-gray-950 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-2xl font-black" style={{ fontFamily:"'Newsreader',Georgia,serif", color:"white" }}>
            News<span style={{ color:"#E8A020" }}>CTL</span>
          </span>
          <p className="text-[11px] text-gray-600 mt-1">Fast. Verified. Yours.</p>
        </div>
        <div className="flex flex-wrap gap-6">
          {links.map(l => (
            <button key={l} className="text-sm text-gray-500 hover:text-white transition-colors">{l}</button>
          ))}
        </div>
        <p className="text-xs text-gray-700">© 2025 NewsCTL. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────
// ROOT EXPORT
// ─────────────────────────────────────────────────────────────

export default function NewsCTLHomePage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,700;0,6..72,800;0,6..72,900;1,6..72,700&display=swap');
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        html { scroll-behavior: smooth; }
        *::-webkit-scrollbar { display: none; }
        * { scrollbar-width: none; -ms-overflow-style: none; }
      `}</style>
      <main className="relative bg-white antialiased">
        <Hero />
        <Stats />
        <About />
        <NewsSlider />
        <Testimonials />
        <TrustedBy />
        <HowItWorks />
        <FinalCTA />
      </main>
    </>
  );
}