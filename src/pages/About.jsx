import { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import {
  Heart, Shield, Target, CheckCircle,
  XCircle, ArrowRight, GraduationCap, Lightbulb, Mail, Send
} from 'lucide-react';
import MobileHeader from '@/components/MobileHeader';
import AmbientBackground from '@/components/shared/AmbientBackground';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
};

export default function About() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`CareGuide Contact: Message from ${name || 'a user'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:Vita.Guide1@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <MobileHeader title="About" />
      <div className="bg-background">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="relative text-center mb-16">
          <AmbientBackground tone="blue" />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl mb-6"
          >
            <Heart className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="relative text-4xl sm:text-5xl font-bold text-foreground mb-4">
            About This Project
          </h1>
          <p className="relative text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A student-built app designed to help our community find the right healthcare faster.
          </p>
        </div>

        {/* Mission Section */}
        <motion.section {...fadeUp} className="mb-16">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-8 sm:p-10 text-white">
            <div className="flex items-start gap-5">
              <div className="p-3 bg-white/20 rounded-xl">
                <Target className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
                <p className="text-blue-100 text-lg leading-relaxed">
                  We believe everyone deserves quick access to healthcare information.
                  Our goal is to help you find the right care — whether it's an emergency room,
                  urgent care, or affordable clinic — without the confusion.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* What We Do / Don't Do */}
        <motion.section {...fadeUp} className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">What This App Does</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-lift bg-white rounded-2xl border border-green-200 p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">What We Do</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Help you find nearby hospitals and clinics',
                  'Match you with facilities based on your needs',
                  'Provide basic first-aid guidance',
                  'Show verified, student-researched information',
                  'Offer low-cost and free care options'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-lift bg-white rounded-2xl border border-red-200 p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">What We Don't Do</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Provide medical diagnoses',
                  'Replace professional medical advice',
                  'Guarantee availability or wait times',
                  'Handle emergency dispatch (call 911)',
                  'Store your personal health data'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Student Built */}
        <motion.section {...fadeUp} className="mb-16">
          <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-10 text-white">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-teal-500/20 blur-3xl ambient-float-slow" aria-hidden="true" />
            <div className="relative flex flex-col sm:flex-row items-start gap-6">
              <div className="p-4 bg-white/10 rounded-2xl">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-3">Built by Students</h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-4">
                  This project was created by students who saw a need in our community.
                  We noticed that when people need healthcare, they often don't know where to go
                  or what to do first — especially in stressful situations.
                </p>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Every piece of information in this app has been carefully researched and verified.
                  We're committed to keeping this resource accurate, helpful, and free for everyone.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Safety & Ethics */}
        <motion.section {...fadeUp} className="mb-16">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8">
            <div className="flex items-start gap-5">
              <div className="p-3 bg-amber-100 rounded-xl">
                <Shield className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-amber-900 mb-3">Safety & Ethics Statement</h2>
                <ul className="space-y-2 text-amber-800">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 mt-1">•</span>
                    We prioritize user safety in all our guidance
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 mt-1">•</span>
                    We never collect or store personal health information
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 mt-1">•</span>
                    Our recommendations are suggestions only, not medical advice
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 mt-1">•</span>
                    We encourage users to call 911 for any life-threatening emergencies
                  </li>
                </ul>
                <Link to={createPageUrl('Safety')} className="inline-block mt-4">
                  <Button variant="outline" className="border-amber-300 text-amber-800 hover:bg-amber-100 gap-2">
                    Read Full Disclaimer <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section {...fadeUp} className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-2xl mb-6">
            <Lightbulb className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Have Feedback?</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Help us improve this app by sharing your experience. Every piece of feedback makes a difference.
          </p>
          <Link to={createPageUrl('Feedback')}>
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 gap-2">
              Share Feedback <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.section>

        {/* Contact Us */}
        <motion.section {...fadeUp} className="mb-8">
          <div className="card-lift bg-white rounded-3xl border border-border p-8 sm:p-10 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Contact Us</h2>
                <p className="text-muted-foreground text-sm">We'd love to hear from you</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1.5">Your Name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1.5">Your Email</label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="h-11"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1.5">Message <span className="text-red-500">*</span></label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What's on your mind?"
                  required
                  rows={4}
                  className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <p className="text-xs text-muted-foreground/60">
                  Sends to <span className="font-medium text-muted-foreground">Vita.Guide1@gmail.com</span>
                </p>
                <Button type="submit" disabled={!message.trim()} className="bg-teal-600 hover:bg-teal-700 gap-2 min-w-[130px]">
                  <Send className="w-4 h-4" /> Send Message
                </Button>
              </div>
            </form>
          </div>
        </motion.section>
      </div>
      </div>
    </>
  );
}