/**
 * Landing page — hero, features, how it works, CTA.
 * Awwwards-level dark luxury aesthetic.
 */
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ShieldCheck, Download } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1 },
}

const features = [
  {
    icon: Sparkles,
    title: 'AI Generated Content',
    desc: 'Groq writes your bullet points so you sound like a pro.',
  },
  {
    icon: ShieldCheck,
    title: 'ATS Optimized',
    desc: 'Pass any applicant tracking system and get seen by recruiters.',
  },
  {
    icon: Download,
    title: 'One Click Export',
    desc: 'Download as PDF instantly and apply with confidence.',
  },
]

const steps = [
  { num: '01', title: 'Fill your basic info', desc: 'Name, contact, and role.' },
  { num: '02', title: 'AI generates content', desc: 'Professional bullets in seconds.' },
  { num: '03', title: 'Download your resume', desc: 'PDF ready to send.' },
]

export function Landing() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] relative overflow-hidden">
      {/* Animated gradient mesh background */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#0d1f0d] rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#0a150a] rounded-full blur-[100px]" />
      </div>

      <Navbar />

      <main className="relative z-10 pt-24">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 md:px-8 py-20 md:py-32">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <motion.h1
                variants={item}
                className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white"
              >
                Build Resumes That
                <br />
                <span className="text-[#C8F53F]">Get You Hired.</span>
              </motion.h1>
              <motion.p
                variants={item}
                className="mt-6 text-lg text-[#666] max-w-md"
              >
                AI-powered resume builder that crafts ATS-optimized resumes in seconds.
              </motion.p>
              <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
                <Link to="/auth">
                  <Button magnetic>Start Building Free</Button>
                </Link>
                <Link to="/#how-it-works">
                  <Button variant="ghost" magnetic>See Examples</Button>
                </Link>
              </motion.div>
            </div>
            {/* Floating resume mockup */}
            <motion.div
              variants={item}
              className="relative hidden md:block"
              initial={{ rotate: -3, y: 20 }}
              animate={{ rotate: 0, y: 0 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 4 }}
            >
              <motion.div
                whileHover={{ y: -8, rotate: 2 }}
                className="rounded-2xl border border-[#222] bg-[#1A1A1A] p-6 shadow-2xl"
              >
                <div className="h-2 w-16 rounded bg-[#333]" />
                <div className="mt-4 h-3 w-3/4 rounded bg-[#222]" />
                <div className="mt-2 h-3 w-1/2 rounded bg-[#222]" />
                <div className="mt-6 h-2 w-full rounded bg-[#333]" />
                <div className="mt-2 space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-2 rounded bg-[#222] w-full" />
                  ))}
                </div>
                <div className="mt-4 text-xs text-[#C8F53F] font-mono">Resume.pdf</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 md:px-8 py-20">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-white text-center mb-12"
          >
            Why ResumeAI
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card hover>
                  <div className="w-12 h-12 rounded-xl bg-[#C8F53F]/10 flex items-center justify-center text-[#C8F53F] mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-2">{title}</h3>
                  <p className="text-[#666] text-sm">{desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="mx-auto max-w-6xl px-4 md:px-8 py-20">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-white text-center mb-16"
          >
            How It Works
          </motion.h2>
          <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#222] via-[#C8F53F]/50 to-[#222]" />
            {steps.map(({ num, title, desc }, i) => (
              <motion.div
                key={num}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative flex-1 text-center md:pt-8"
              >
                <div className="w-12 h-12 rounded-full bg-[#1A1A1A] border-2 border-[#C8F53F] flex items-center justify-center text-[#C8F53F] font-mono text-sm mx-auto">
                  {num}
                </div>
                <h3 className="font-display text-lg font-semibold text-white mt-4">{title}</h3>
                <p className="text-[#666] text-sm mt-1 max-w-xs mx-auto">{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-4 md:px-8 py-20">
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-[#222] bg-[#111] p-12 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#C8F53F]" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Ready to land your dream job?
            </h2>
            <p className="mt-4 text-[#666] max-w-md mx-auto">
              Create your ATS-optimized resume in minutes. No credit card required.
            </p>
            <Link to="/auth" className="inline-block mt-8">
              <Button magnetic>Start Building Free</Button>
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
