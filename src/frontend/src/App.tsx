import { JobsHistory } from "@/components/JobsHistory";
import { Navbar } from "@/components/Navbar";
import { TranslationTool } from "@/components/TranslationTool";
import { Toaster } from "@/components/ui/sonner";
import {
  Check,
  Download,
  Globe,
  Languages,
  MessageCircle,
  Mic2,
  Subtitles,
  Upload,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const HERO_STEPS = [
  { icon: Upload, label: "Upload Media" },
  { icon: Globe, label: "Select Language" },
  { icon: Zap, label: "Process" },
  { icon: Download, label: "Download" },
];

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="hero-gradient pt-24 pb-20 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-[13px] text-white/80 font-medium">
            <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
            AI-Powered Video Translation
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-white font-display font-extrabold leading-tight"
          style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
        >
          Seamlessly Translate
          <br />
          <span className="text-[#60A5FA]">Video & Audio</span> Instantly.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-white/65 text-[17px] mt-5 max-w-2xl mx-auto leading-relaxed"
        >
          Upload your video, choose a target language, and let AI handle the
          rest. Professional dubbing quality in 100+ languages in minutes.
        </motion.p>

        {/* Tool card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-12 max-w-3xl mx-auto blue-glow"
        >
          <TranslationTool />
        </motion.div>

        {/* Steps row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 max-w-2xl mx-auto grid grid-cols-4 gap-4"
        >
          {HERO_STEPS.map((step) => (
            <div key={step.label} className="flex flex-col items-center gap-2">
              <div className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <step.icon className="w-5 h-5 text-white/80" />
              </div>
              <span className="text-[12px] text-white/60 text-center font-medium">
                {step.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      title: "Upload Your Video",
      desc: "Drag and drop any video file — MP4, MOV, WebM, or AVI. We support files up to 2GB.",
      step: "01",
    },
    {
      icon: Globe,
      title: "Choose Target Language",
      desc: "Pick from 100+ languages with regional dialects. We preserve tone, context, and meaning.",
      step: "02",
    },
    {
      icon: Zap,
      title: "AI Processes Your Video",
      desc: "Our neural network analyzes speech, translates content, and synthesizes natural-sounding audio.",
      step: "03",
    },
    {
      icon: Download,
      title: "Download & Share",
      desc: "Get your translated video with synced audio, subtitles, or audio-only output in seconds.",
      step: "04",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[13px] font-semibold text-[#2563EB] uppercase tracking-widest">
            Process
          </span>
          <h2 className="text-[32px] font-display font-bold text-[#111827] mt-2">
            How It Works
          </h2>
          <p className="text-[16px] text-[#6B7280] mt-3 max-w-xl mx-auto">
            From upload to download in four simple steps
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative mb-5">
                <div className="w-16 h-16 rounded-full bg-[#EAF2FF] flex items-center justify-center group-hover:bg-[#DBEAFE] transition-colors">
                  <step.icon className="w-7 h-7 text-[#2563EB]" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#111827] text-white text-[10px] font-bold flex items-center justify-center">
                  {step.step}
                </span>
              </div>
              <h3 className="text-[15px] font-semibold text-[#111827] mb-2">
                {step.title}
              </h3>
              <p className="text-[13px] text-[#6B7280] leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function FeaturesSection() {
  const features = [
    {
      icon: Mic2,
      title: "AI Dubbing",
      desc: "State-of-the-art neural voices that match the original speaker's tone, pace, and emotion for natural-sounding results.",
      badge: "Core Feature",
    },
    {
      icon: Globe,
      title: "Accent Variety",
      desc: "Choose from dozens of regional accents per language. Spanish (Mexico vs. Spain), French (Canadian vs. European), and more.",
      badge: "New",
    },
    {
      icon: Subtitles,
      title: "Subtitle Sync",
      desc: "Automatically generate perfectly timed subtitles in the target language, exported as SRT, VTT, or burned into the video.",
      badge: "Popular",
    },
    {
      icon: Languages,
      title: "100+ Languages",
      desc: "Comprehensive language support including right-to-left languages like Arabic and Hebrew, with full Unicode support.",
      badge: "Global",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[13px] font-semibold text-[#2563EB] uppercase tracking-widest">
            Capabilities
          </span>
          <h2 className="text-[32px] font-display font-bold text-[#111827] mt-2">
            Powerful Features
          </h2>
          <p className="text-[16px] text-[#6B7280] mt-3 max-w-xl mx-auto">
            Everything you need to reach a global audience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:shadow-md hover:border-[#BFDBFE] transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EAF2FF] flex items-center justify-center mb-4 group-hover:bg-[#DBEAFE] transition-colors">
                <feature.icon className="w-6 h-6 text-[#2563EB]" />
              </div>
              <span className="inline-block text-[10px] font-semibold text-[#2563EB] bg-[#EAF2FF] rounded-full px-2.5 py-0.5 mb-3">
                {feature.badge}
              </span>
              <h3 className="text-[15px] font-semibold text-[#111827] mb-2">
                {feature.title}
              </h3>
              <p className="text-[13px] text-[#6B7280] leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "forever",
      desc: "Perfect for trying out LinguoDub",
      features: [
        "5 video translations/month",
        "Up to 10 min per video",
        "3 languages",
        "Standard quality",
      ],
      cta: "Get Started Free",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$29",
      period: "per month",
      desc: "For content creators and small teams",
      features: [
        "50 video translations/month",
        "Up to 60 min per video",
        "100+ languages",
        "HD quality",
        "Priority processing",
      ],
      cta: "Start Pro Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      desc: "For large organizations",
      features: [
        "Unlimited translations",
        "Unlimited video length",
        "All languages",
        "4K quality",
        "Dedicated support",
        "API access",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-[#F9FAFB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[13px] font-semibold text-[#2563EB] uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="text-[32px] font-display font-bold text-[#111827] mt-2">
            Simple, Transparent Pricing
          </h2>
          <p className="text-[16px] text-[#6B7280] mt-3">
            No hidden fees. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl p-7 ${
                plan.highlighted
                  ? "bg-[#111827] text-white shadow-card ring-2 ring-[#2563EB] ring-offset-2"
                  : "bg-white border border-[#E5E7EB]"
              }`}
            >
              {plan.highlighted && (
                <span className="inline-block text-[10px] font-bold text-[#111827] bg-[#60A5FA] rounded-full px-2.5 py-1 mb-3">
                  MOST POPULAR
                </span>
              )}
              <h3
                className={`text-[18px] font-bold mb-1 ${
                  plan.highlighted ? "text-white" : "text-[#111827]"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-[13px] mb-4 ${
                  plan.highlighted ? "text-white/60" : "text-[#6B7280]"
                }`}
              >
                {plan.desc}
              </p>
              <div className="flex items-baseline gap-1 mb-6">
                <span
                  className={`text-[40px] font-extrabold leading-none ${
                    plan.highlighted ? "text-white" : "text-[#111827]"
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-[13px] ${
                    plan.highlighted ? "text-white/50" : "text-[#9CA3AF]"
                  }`}
                >
                  /{plan.period}
                </span>
              </div>
              <ul className="space-y-2.5 mb-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check
                      className={`w-4 h-4 shrink-0 ${
                        plan.highlighted ? "text-[#60A5FA]" : "text-[#2563EB]"
                      }`}
                    />
                    <span
                      className={`text-[13px] ${
                        plan.highlighted ? "text-white/80" : "text-[#374151]"
                      }`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`w-full py-2.5 rounded-xl text-[14px] font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                    : "bg-[#F3F4F6] text-[#111827] hover:bg-[#E5E7EB]"
                }`}
                data-ocid="pricing.primary_button"
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const currentYear = new Date().getFullYear();
  const footerLinks = [
    {
      title: "Product",
      items: ["Features", "How it Works", "Pricing", "API Access"],
    },
    {
      title: "Resources",
      items: ["Documentation", "Blog", "Support", "Status"],
    },
    {
      title: "Company",
      items: ["About", "Careers", "Privacy", "Terms"],
    },
  ];

  return (
    <footer className="bg-[#111827] text-white py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#1F2937] flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/generated/linguo-icon-transparent.dim_64x64.png"
                  alt="LinguoDub"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-bold text-[17px]">
                LinguoDub
              </span>
            </div>
            <p className="text-[13px] text-white/50 leading-relaxed max-w-xs">
              Professional AI-powered video translation for content creators
              worldwide.
            </p>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] font-semibold text-white/80 uppercase tracking-wider mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className="text-[13px] text-white/50 hover:text-white transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-white/40">
            © {currentYear}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="text-white/60 hover:text-white transition-colors underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-[12px] text-white/40">
            LinguoDub — Speak Every Language
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Floating Chat Button ──────────────────────────────────────────────────────
function FloatingChat() {
  return (
    <button
      type="button"
      className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#111827] shadow-lg flex items-center justify-center hover:bg-[#1F2937] transition-all hover:scale-105 active:scale-95 z-40"
      aria-label="Open chat"
      data-ocid="chat.open_modal_button"
    >
      <MessageCircle className="w-5 h-5 text-white" />
    </button>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <FeaturesSection />
        <PricingSection />
        <JobsHistory />
      </main>
      <Footer />
      <FloatingChat />
      <Toaster richColors position="top-right" />
    </div>
  );
}
