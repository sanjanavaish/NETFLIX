import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { IoChevronForwardOutline, IoAddOutline, IoRemoveOutline } from 'react-icons/io5'
import Button from '@/components/Button'
import ThreePosters from '@/features/auth/components/ThreePosters'
import Logo from '@/components/Logo'

export default function Landing() {
  const [email, setEmail] = useState('')
  const [activeFaq, setActiveFaq] = useState(null)
  const [showSplash, setShowSplash] = useState(true)
  const navigate = useNavigate()

  // Netflix "Ta-Dum" Synthesizer using browser Web Audio API
  const playTaDum = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) return
      const ctx = new AudioContext()
      
      // Drum beat 1 (deep bass 80Hz -> 30Hz)
      const osc1 = ctx.createOscillator()
      const gain1 = ctx.createGain()
      osc1.type = 'sine'
      osc1.frequency.setValueAtTime(80, ctx.currentTime)
      osc1.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.3)
      gain1.gain.setValueAtTime(0.8, ctx.currentTime)
      gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)
      osc1.connect(gain1)
      gain1.connect(ctx.destination)
      osc1.start()
      osc1.stop(ctx.currentTime + 0.3)
      
      // Drum beat 2 (deep bass 85Hz -> 35Hz at 0.12s)
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = 'sine'
      osc2.frequency.setValueAtTime(85, ctx.currentTime + 0.12)
      osc2.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.42)
      gain2.gain.setValueAtTime(0.8, ctx.currentTime + 0.12)
      gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.42)
      osc2.connect(gain2)
      gain2.connect(ctx.destination)
      osc2.start(ctx.currentTime + 0.12)
      osc2.stop(ctx.currentTime + 0.42)

      // Ringing metallic chord (triangles for metallic textures)
      const frequencies = [220, 330, 440, 554]
      frequencies.forEach((f) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(f, ctx.currentTime + 0.22)
        gain.gain.setValueAtTime(0.12, ctx.currentTime + 0.22)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(ctx.currentTime + 0.22)
        osc.stop(ctx.currentTime + 1.8)
      })
    } catch (err) {
      console.warn('Audio Context block', err)
    }
  }

  // Play audio on the very first interaction
  useEffect(() => {
    const playOnFirstInteraction = () => {
      playTaDum()
      window.removeEventListener('click', playOnFirstInteraction)
      window.removeEventListener('keydown', playOnFirstInteraction)
    }
    window.addEventListener('click', playOnFirstInteraction)
    window.addEventListener('keydown', playOnFirstInteraction)
    return () => {
      window.removeEventListener('click', playOnFirstInteraction)
      window.removeEventListener('keydown', playOnFirstInteraction)
    }
  }, [])

  // Splash intro timer (fades out after 2.5 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  const handleGetStarted = (e) => {
    e.preventDefault()
    if (!email) return
    navigate(`/signup?email=${encodeURIComponent(email)}`)
  }

  const faqs = [
    {
      q: 'What is Netflix?',
      a: 'Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want – all for one low monthly price.'
    },
    {
      q: 'How much does Netflix cost?',
      a: 'Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $6.99 to $22.99 a month. No extra costs, no contracts.'
    },
    {
      q: 'Where can I watch?',
      a: 'Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web from your personal computer or on any internet-connected device.'
    },
    {
      q: 'How do I cancel?',
      a: 'Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.'
    },
    {
      q: 'What can I watch on Netflix?',
      a: 'Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning originals, and more. Watch as much as you want, anytime you want.'
    }
  ]

  return (
    <div className="relative min-h-screen bg-netflix-bg text-white overflow-x-hidden font-sans">
      
      {/* 1. INTRO CINEMATIC SPLASH SCREEN */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="netflix-logo-splash select-none pointer-events-none flex justify-center items-center"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            >
              <Logo type="icon" className="w-24 h-24 md:w-32 md:h-32" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D WebGL Scroll Gallery Background */}
      <ThreePosters />
      
      {/* Darkening overlay blending posters canvas into background */}
      <div className="absolute inset-0 bg-gradient-to-t from-netflix-bg via-netflix-bg/60 to-netflix-bg z-10 pointer-events-none" />

      {/* HEADER */}
      <header className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 py-6 flex items-center justify-between">
        <Link to="/" className="hover:opacity-90 transition-opacity">
          <Logo className="h-6 md:h-8 w-auto text-white select-none" />
        </Link>
        <Button variant="primary" size="sm" onClick={() => navigate('/login')}>
          Sign In
        </Button>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-4xl mx-auto text-center px-4 py-20 md:py-32 flex flex-col items-center space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] max-w-3xl"
        >
          Unlimited movies, TV shows, and more
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg sm:text-2xl font-light text-netflix-text-secondary"
        >
          Watch anywhere. Cancel anytime.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm sm:text-lg text-netflix-text font-medium"
        >
          Ready to watch? Enter your email to create or restart your membership.
        </motion.p>

        {/* Email intake */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          onSubmit={handleGetStarted}
          className="w-full max-w-2xl flex flex-col sm:flex-row gap-3 pt-4 justify-center items-stretch"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            required
            className="flex-grow px-5 py-4 rounded-xl bg-black/60 border border-netflix-border/50 text-white placeholder-netflix-text-secondary/70 focus:outline-none focus:border-netflix-primary transition-colors text-base"
          />
          <Button
            type="submit"
            className="px-8 py-4 text-base font-bold flex items-center justify-center space-x-2"
          >
            <span>Get Started</span>
            <IoChevronForwardOutline className="text-lg" />
          </Button>
        </motion.form>
      </section>

      {/* SEPARATOR */}
      <div className="h-2 bg-netflix-card border-y border-netflix-border/40 w-full" />

      {/* FAQ SECTION */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 py-20 space-y-12">
        <h2 className="text-3xl sm:text-5xl font-black text-center tracking-tight">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index
            return (
              <div
                key={index}
                className="bg-netflix-card/60 border border-netflix-border/40 rounded-xl overflow-hidden shadow-lg transition-colors duration-300 hover:bg-netflix-card/90"
              >
                {/* Question */}
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold text-lg md:text-xl text-white select-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <IoRemoveOutline className="text-2xl text-netflix-primary" />
                  ) : (
                    <IoAddOutline className="text-2xl text-netflix-primary" />
                  )}
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="border-t border-netflix-border/30"
                    >
                      <p className="p-6 text-netflix-text-secondary text-sm md:text-base leading-relaxed font-light">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>

      {/* SEPARATOR */}
      <div className="h-2 bg-netflix-card border-y border-netflix-border/40 w-full" />

      {/* FOOTER */}
      <footer className="relative z-10 max-w-5xl mx-auto px-6 py-12 text-xs text-netflix-text-secondary font-light text-center space-y-2">
        <p>Questions? Call 1-800-892-0000</p>
        <p>© 1997-2026 Netflx, Inc. Frontend portfolio project inspired by Netflix design system.</p>
      </footer>
    </div>
  )
}
