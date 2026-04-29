import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, ShoppingBag, ShieldCheck, Smartphone, Landmark } from 'lucide-react';

const FadeUp: React.FC<{ children: React.ReactNode, delay?: number, className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFormSubmitted(true);
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'What We Do', href: '#what-we-do' },
    { name: 'Who I Am', href: '#who-i-am' },
    { name: 'Get Involved', href: '#get-involved' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-surface font-sans text-text-main overflow-x-hidden">
      {/* SECTION 1 — Sticky Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white h-16 border-b border-gray-100 flex items-center' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
          <a href="#" className={`font-serif text-2xl font-bold ${isScrolled ? 'text-primary' : 'text-primary md:text-white'}`}>
            DigiBrücke
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  isScrolled ? 'text-text-main' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-primary z-50 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className={isScrolled ? 'text-text-main' : 'text-white'} size={24} /> : <Menu className={isScrolled ? 'text-text-main' : 'text-white'} size={24} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white shadow-lg py-6 px-6 flex flex-col space-y-4 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-text-main font-medium text-lg border-b border-gray-100 pb-2"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* SECTION 2 — Hero */}
      <section className="relative min-h-screen bg-primary flex items-center justify-center pt-20 px-6 overflow-hidden">
        {/* Subtle diagonal line pattern overlay */}
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 0, transparent 50%)',
            backgroundSize: '40px 40px'
          }}
        />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <FadeUp>
            <p className="text-accent uppercase tracking-[0.2em] text-xs font-bold mb-4 block">
              Millennium Fellowship Applicant · United Nations Academic Impact
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6">
              Bridging the Digital Divide in Bernburg
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-xl md:text-2xl text-white/90 font-medium mb-6">
              One student. One senior. One conversation at a time.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
              DigiBrücke connects international students at Hochschule Anhalt with elderly residents who have no one nearby to guide them through digital life — safely, patiently, and consistently.
            </p>
          </FadeUp>
          <FadeUp delay={0.4} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#about" className="inline-block flex-shrink-0 bg-accent text-primary px-8 py-3 font-bold rounded-sm w-full sm:w-auto text-center">
              Learn More
            </a>
            <a href="#get-involved" className="inline-block flex-shrink-0 border border-white text-white px-8 py-3 font-bold rounded-sm w-full sm:w-auto text-center">
              Get Involved
            </a>
          </FadeUp>
        </div>
      </section>

      {/* SECTION 3 — The Problem */}
      <section id="about" className="py-24 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <h2 className="font-serif text-4xl md:text-5xl text-primary text-center mb-16">
              A city with two kinds of isolation
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                num: "01",
                title: "A shrinking, aging city",
                body: "Bernburg's population is aging rapidly. Young people leave for larger cities, leaving seniors increasingly isolated with no family nearby to turn to."
              },
              {
                num: "02",
                title: "No one to ask",
                body: "Elderly residents want to order medication online, video call their doctor, and access government services. But without family support, one wrong click feels like a risk they cannot take."
              },
              {
                num: "03",
                title: "The most targeted, least protected",
                body: "Seniors are the primary target of online scams and phishing attacks in Germany. Without basic digital awareness, the consequences can be devastating."
              }
            ].map((item, idx) => (
              <FadeUp key={idx} delay={idx * 0.1}>
                <div className="bg-white p-8 border-l-4 border-accent shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="flex gap-4">
                    <span className="text-accent font-serif text-3xl font-bold">{item.num}</span>
                    <div>
                      <h4 className="font-bold text-sm mb-1 text-primary">{item.title}</h4>
                      <p className="text-xs text-text-main/70 leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — What We Do */}
      <section id="what-we-do" className="py-24 px-6 bg-light">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <h2 className="font-serif text-4xl md:text-5xl text-primary text-center mb-16">
              What DigiBrücke does
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {[
              { icon: ShoppingBag, title: "Safe Online Shopping and Pharmacy Ordering" },
              { icon: ShieldCheck, title: "Cybercrime and Phishing Awareness" },
              { icon: Smartphone, title: "Smartphone Basics and Video Calling" },
              { icon: Landmark, title: "Government Digital Services Navigation" }
            ].map((feature, idx) => (
              <FadeUp key={idx} delay={idx * 0.1}>
                <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm flex items-start gap-6 hover:shadow-md transition-all">
                  <div className="bg-light p-4 rounded-full text-accent shrink-0">
                    <feature.icon size={28} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-primary mb-2 mt-1">{feature.title}</h3>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.4}>
            <p className="text-xl text-center text-text-main max-w-4xl mx-auto leading-relaxed">
              No workshops. No seminars. Just one student sitting with one senior, at a library, a community centre, or at home — at their pace, on their terms, every week.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* SECTION 5 — How It Works */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <h2 className="font-serif text-4xl md:text-5xl text-primary text-center mb-20">
              How it works
            </h2>
          </FadeUp>
          
          <div className="relative">
            {/* Desktop connecting line */}
            <div className="hidden md:block absolute top-[16px] left-[15%] right-[15%] h-px border-t-2 border-dashed border-accent -z-10" />

            <div className="grid md:grid-cols-3 gap-12 text-center">
              {[
                {
                  num: "1",
                  title: "A senior is referred",
                  body: "A senior resident signs up or is referred by a local welfare organisation. We have a short conversation to understand their needs and comfort level."
                },
                {
                  num: "2",
                  title: "We find the right match",
                  body: "We match them with an international student from Hochschule Anhalt. We consider language, availability, personality, and the senior's specific digital goals."
                },
                {
                  num: "3",
                  title: "Sessions begin",
                  body: "Regular weekly meetings start. Practical, patient, and entirely at the senior's pace. No jargon. No rushing. Just progress."
                }
              ].map((step, idx) => (
                <FadeUp key={idx} delay={idx * 0.1} className="relative z-10 flex flex-col items-center">
                  <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-bold text-[10px] mb-6">
                    {step.num}
                  </div>
                  <h3 className="font-bold text-sm text-primary mb-2">{step.title}</h3>
                  <p className="text-xs text-text-main/70 leading-relaxed max-w-sm mx-auto">{step.body}</p>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — About the Founder */}
      <section id="who-i-am" className="py-24 px-6 bg-light">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <FadeUp>
              <div className="w-64 h-64 md:w-80 md:h-80 bg-primary rounded-full flex items-center justify-center shadow-xl">
                <span className="font-serif text-6xl md:text-8xl text-accent">SJ</span>
              </div>
            </FadeUp>
          </div>
          
          <div className="lg:col-span-7">
            <FadeUp delay={0.1}>
              <p className="text-accent uppercase tracking-widest text-sm font-bold mb-3">Founder</p>
              <h2 className="font-serif text-5xl text-primary mb-2">Shubh Jaiswal</h2>
              <p className="text-text-main/70 font-medium mb-8">Millennium Fellowship Applicant · Hochschule Anhalt, Bernburg</p>
            </FadeUp>
            
            <FadeUp delay={0.2}>
              <p className="leading-relaxed mb-8 text-lg">
                I am a business student originally from India, currently studying International Business Administration at Hochschule Anhalt. Before DigiBrücke, I co-founded SUPANI, an atmospheric water generation startup that secured government contracts in three countries. Through AIESEC, I volunteered as a teacher for displaced children near the Turkish-Syrian border and for underprivileged children in Mumbai. I came to Bernburg and saw elderly people struggling with a self-checkout machine at the supermarket and thought — nobody is helping these people, and I actually could.
              </p>
            </FadeUp>
            
            <FadeUp delay={0.3}>
              <div className="bg-white p-8 border-l-4 border-accent shadow-sm mb-10">
                <span className="text-accent uppercase tracking-widest text-[10px] font-bold block mb-4">Founder's Note</span>
                <p className="text-sm italic leading-relaxed text-text-main/70">
                  "The gap is not awareness that technology exists. It is having one trusted person who will sit with you and show you, without judgment."
                </p>
              </div>
            </FadeUp>
            
            <FadeUp delay={0.4}>
              <div className="flex flex-wrap gap-3">
                {[
                  "Millennium Fellowship Applicant 2026",
                  "AIESEC Volunteer",
                  "Startup Founder",
                  "Hochschule Anhalt"
                ].map((tag) => (
                  <span key={tag} className="bg-primary text-accent px-4 py-2 rounded-full text-xs font-bold tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* SECTION 7 — Fellowship Badge */}
      <section className="py-20 px-6 bg-primary text-center">
        <div className="max-w-4xl mx-auto">
          <FadeUp>
            <hr className="border-accent/30 max-w-[100px] border-t-2 mx-auto mb-8" />
            <p className="text-accent uppercase tracking-[0.2em] text-sm font-bold mb-4 font-sans">
              Applying to the Millennium Fellowship
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
              About the Millennium Fellowship
            </h2>
            <p className="text-blue-100/80 max-w-2xl mx-auto leading-relaxed text-lg mb-8">
              DigiBrücke was created as part of my application to the Millennium Fellowship Class of 2026 — a program of the United Nations Academic Impact and Millennium Campus Network dedicated to student-led social impact.
            </p>
            <hr className="border-accent/30 max-w-[100px] border-t-2 mx-auto" />
          </FadeUp>
        </div>
      </section>

      {/* SECTION 8 — Get Involved */}
      <section id="get-involved" className="py-24 px-6 bg-surface relative overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <h2 className="font-serif text-4xl md:text-5xl text-primary text-center mb-16">
              Want to help?
            </h2>
          </FadeUp>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <FadeUp delay={0.1}>
              <div className="bg-primary text-white p-10 rounded-2xl h-full shadow-lg">
                <h3 className="font-serif text-3xl mb-6">Are you a student?</h3>
                <ul className="space-y-4">
                  {[
                    "Volunteer 1-2 hours per week",
                    "No special skills needed beyond patience and a smartphone",
                    "Gain real community impact experience"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span className="text-blue-50/90 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
            
            <FadeUp delay={0.2}>
              <div className="bg-light border border-blue-100 text-primary p-10 rounded-2xl h-full shadow-sm">
                <h3 className="font-serif text-3xl mb-6">Do you know a senior?</h3>
                <ul className="space-y-4">
                  {[
                    "Refer a neighbour, family friend, or community member",
                    "We will reach out and handle everything from there",
                    "Sessions are free, flexible, and come to them"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span className="text-primary/80 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.3}>
            <div className="max-w-2xl mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100 mt-8">
              {!isFormSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary block">Full Name</label>
                    <input required type="text" className="w-full p-4 bg-light border border-transparent rounded focus:border-accent focus:bg-white outline-none transition-all" placeholder="Jane Doe" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary block">Email Address</label>
                    <input required type="email" className="w-full p-4 bg-light border border-transparent rounded focus:border-accent focus:bg-white outline-none transition-all" placeholder="jane@example.com" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary block">I am a...</label>
                    <select required className="w-full p-4 bg-light border border-transparent rounded focus:border-accent focus:bg-white outline-none transition-all text-text-main">
                      <option value="">Please select one...</option>
                      <option value="student">Student</option>
                      <option value="senior">Senior</option>
                      <option value="referring">Referring someone</option>
                      <option value="organisation">Organisation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary block">Your message</label>
                    <textarea required rows={4} className="w-full p-4 bg-light border border-transparent rounded focus:border-accent focus:bg-white outline-none transition-all resize-none" placeholder="How would you like to get involved?..." />
                  </div>
                  
                  <button type="submit" className="w-full bg-accent hover:bg-accent/90 text-primary font-bold py-4 px-8 rounded transition-all transform hover:-translate-y-0.5 mt-4">
                    Send Message
                  </button>
                </form>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-light text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck size={32} />
                  </div>
                  <h3 className="font-serif text-3xl text-primary mb-4">
                    Thank you.
                  </h3>
                  <p className="text-text-main/80 text-lg">
                    We will be in touch soon.
                  </p>
                </div>
              )}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* SECTION 9 — Footer */}
      <footer id="contact" className="bg-primary text-white pt-20 pb-8 px-6 border-t font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div>
              <h2 className="font-serif text-3xl text-accent mb-4">DigiBrücke</h2>
              <p className="text-blue-100/70 text-sm leading-relaxed max-w-xs">
                A peer-to-peer digital literacy initiative.<br />
                Bernburg, Germany.
              </p>
            </div>
            
            <div className="md:ml-auto">
              <h4 className="font-bold mb-6 tracking-wide text-xs uppercase text-blue-100/50">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-blue-100/80 hover:text-accent transition-colors text-sm">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="md:ml-auto">
              <h4 className="font-bold mb-6 tracking-wide text-xs uppercase text-blue-100/50">Contact</h4>
              <ul className="space-y-3 text-sm text-blue-100/80">
                <li><a href="mailto:jaiswalshubh000@gmail.com" className="hover:text-accent transition-colors">jaiswalshubh000@gmail.com</a></li>
                <li>Hochschule Anhalt, Bernburg</li>
                <li className="pt-4 border-t border-white/10 mt-4 text-xs text-blue-100/60 leading-relaxed max-w-xs">
                  Affiliated:<br />Millennium Fellowship Applicant 2026 · UNAI
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-accent/20 pt-8 mt-12 text-center text-xs text-blue-100/40">
            <p>© {new Date().getFullYear()} Shubh Jaiswal · DigiBrücke · All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
