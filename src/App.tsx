/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, CheckCircle2, MapPin, Search, Cpu, Globe, Activity, TrendingDown, Zap, ClipboardCheck, Rocket, QrCode, BellRing, Eye, MessageSquare, ShieldAlert, FileText, BarChart3, ChevronLeft, ChevronRight, Layers, Wrench, Network, PieChart, Construction, Hospital, TrainFront, Plane, Warehouse, Timer, Box, ClipboardList, Twitter, Linkedin, Mail } from 'lucide-react';

export default function App() {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-brand-primary selection:text-white">
      {/* Header / Nav */}
      <Header />

      <main className="px-4 md:px-8 max-w-[1400px] mx-auto py-4">
        {/* Hero Section */}
        <HeroSection />

        {/* Feature Grid Style - Innovations */}
        <section className="py-24">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-slate-400 uppercase mb-4 block">Platform Focus</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight leading-none">
                Designing the Future, <br />
                <span className="text-slate-400">One Asset at a Time</span>
              </h2>
            </div>
            <p className="text-slate-500 max-w-sm text-lg">
              Our platform is a fusion of precision engineering and AI logic, ensuring seamless oversight for high-value operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Search className="w-6 h-6" />}
              title="UK-Based Support"
              description="Dedicated experts available 24/7 to ensure your asset network stays live."
              image="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2574&auto=format&fit=crop"
            />
            <FeatureCard 
              icon={<Cpu className="w-6 h-6" />}
              title="AI-Driven Logic"
              description="Smart algorithms that predict asset movement patterns and alert on anomalies."
              image="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop"
            />
            <FeatureCard 
              icon={<Globe className="w-6 h-6" />}
              title="Global Compliance"
              description="Fully GDPR and ISO 27001 ready, built for the highest security standards."
              image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop"
            />
          </div>
        </section>

        {/* Benefits Section - What you stand to gain */}
        <section className="py-32 px-8 bg-[#f2f5f0] rounded-[3rem] relative overflow-hidden flex items-center justify-center">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#84cc16 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          
          <div className="w-full max-w-6xl relative">
            <span className="text-[10px] font-bold tracking-[0.4em] text-brand-primary uppercase mb-20 block text-center">
              WHAT YOU STAND TO GAIN
            </span>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-12 lg:gap-8 justify-items-center">
              <BenefitItem 
                icon={<TrendingDown className="w-10 h-10" />}
                value="Up to 30%" 
                label="REDUCTION IN MAINTENANCE COSTS" 
              />
              <BenefitItem 
                icon={<Zap className="w-10 h-10" />}
                value="4× Faster" 
                label="ASSET FAULT RESOLUTION" 
              />
              <BenefitItem 
                icon={<ClipboardCheck className="w-10 h-10" />}
                value="100%" 
                label="AUDIT TRAIL COVERAGE" 
              />
              <BenefitItem 
                icon={<Rocket className="w-10 h-10" />}
                value="< 48 hrs" 
                label="ONBOARDING TIME PER SITE" 
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-32 px-4 relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

          <div className="max-w-4xl mx-auto text-center mb-20">
            <span className="text-[10px] font-bold tracking-[0.3em] text-brand-primary uppercase mb-6 block">HOW IT WORKS</span>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-dark mb-8 leading-tight tracking-tighter">
              From Tag to Resolution <br />
              <span className="italic text-brand-primary">in Three Steps</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium leading-relaxed">
              A straightforward workflow your team will adopt immediately — no lengthy training, no disruption to operations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto relative px-4">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[120px] left-0 w-full h-px bg-slate-100 -z-10" />

            <StepCard 
              number="01"
              icon={<QrCode className="w-6 h-6" />}
              title="Tag & Register"
              description="Each asset receives a unique QR or NFC tag. Your team scans once to register it on the platform — capturing location, category, and condition instantly."
            />
            <StepCard 
              number="02"
              icon={<BellRing className="w-6 h-6" />}
              title="AI Monitors & Alerts"
              description="Our AI engine watches every asset in real time — detecting anomalies, flagging overdue maintenance, and predicting failures before they cause operational loss."
            />
            <StepCard 
              number="03"
              icon={<ClipboardCheck className="w-6 h-6" />}
              title="Resolve & Record"
              description="Work orders are auto-generated, assigned to the right team member, and tracked through to verified closure — creating a complete, audit-ready record."
            />
          </div>
        </section>

        {/* Key Features Section - Refined Marquee */}
        <section className="py-24 overflow-hidden bg-[#f2f5f0] relative rounded-[3rem] mx-4 md:mx-8 mb-8 border border-slate-100">
          <div className="max-w-7xl mx-auto px-8 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold tracking-[0.3em] text-brand-primary uppercase mb-4 block">Platform Ecosystem</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter leading-none text-brand-dark">
                Everything You Need <br />
                <span className="text-slate-400">One Intelligent System</span>
              </h2>
            </div>
            <p className="text-slate-500 max-w-sm hidden md:block font-medium">
              A precise, AI-driven infrastructure designed for high-stakes asset management across any sector.
            </p>
          </div>

          <div className="relative flex overflow-hidden py-4">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ 
                duration: isHovered ? 120 : 40, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="flex gap-6 whitespace-nowrap min-w-max px-4 cursor-pointer"
            >
              {[...features, ...features].map((f, i) => (
                <FeatureBox 
                  key={i}
                  icon={f.icon} 
                  title={f.title} 
                  description={f.description}
                  image={f.image}
                />
              ))}
            </motion.div>
            
            {/* Edge Fades */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#f2f5f0] to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#f2f5f0] to-transparent z-10" />
          </div>
        </section>

        {/* Core Modules Section - Bento Grid */}
        <section id="platform" className="py-24">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="text-[10px] font-bold tracking-[0.3em] text-brand-primary uppercase mb-6 block">Core Modules</span>
            <h2 className="text-4xl md:text-6xl font-serif text-brand-dark mb-6 leading-tight tracking-tighter">
              Purpose-Built for the Way <br />
              <span className="italic text-brand-primary text-3xl md:text-5xl">Your Team Actually Operates</span>
            </h2>
            <p className="text-slate-500 text-lg font-medium">
              Each module integrates seamlessly into your existing workflows — no rip-and-replace, no lengthy IT projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-4 max-w-7xl mx-auto h-full px-4">
            {/* Box 1: Asset Lifecycle */}
            <ModuleCard 
              className="md:col-span-3 md:row-span-2"
              icon={<Layers className="w-8 h-8" />}
              title="Asset Lifecycle Management"
              description="Complete digital record from procurement to disposal. QR/NFC hierarchy, warranty tracking, and replacement workflows."
              accent="bg-[#f0f9ff] text-blue-600"
              footer={
                <div className="flex gap-2">
                  <span className="text-[9px] font-bold px-2 py-1 bg-white rounded-md border border-slate-100 uppercase tracking-wider">Hierarchy</span>
                  <span className="text-[9px] font-bold px-2 py-1 bg-white rounded-md border border-slate-100 uppercase tracking-wider">Warranty</span>
                </div>
              }
            />

            {/* Box 2: Fault Reporting */}
            <ModuleCard 
              className="md:col-span-3 md:row-span-1"
              icon={<Wrench className="w-6 h-6" />}
              title="Fault Reporting & Work Orders"
              description="Mobile-first resolution cycle with intelligent auto-routing and SLA escalation."
              accent="bg-[#fdf2f8] text-pink-600"
              isInline
            />

            {/* Box 3: IoT Connect */}
            <ModuleCard 
              className="md:col-span-3 md:row-span-1"
              icon={<Network className="w-6 h-6" />}
              title="IoT & Smart Building Connect"
              description="Unified telemetry from sensors, BMS, and CAFM platforms for real-time monitoring."
              accent="bg-[#f0fdf4] text-emerald-600"
              isInline
            />

            {/* Box 4: Analytics */}
            <ModuleCard 
              className="md:col-span-6 md:row-span-1"
              icon={<PieChart className="w-8 h-8" />}
              title="Analytics & Compliance Dashboard"
              description="Actionable portfolio health insights with automated maintenance certificates, KPI reporting, and ESG tracking."
              accent="bg-[#fefce8] text-amber-600"
              footer={
                <div className="flex gap-6 items-center">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400">AUDIT READY</span>
                    <span className="text-sm font-bold text-brand-dark leading-none">100% Coverage</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400">COMPLIANCE</span>
                    <span className="text-sm font-bold text-brand-dark leading-none">ISO Standard</span>
                  </div>
                </div>
              }
            />
          </div>
        </section>

        {/* Unified Industry & Client Section */}
        <section className="py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto bg-slate-50/80 rounded-[3.5rem] border border-slate-200/60 p-8 md:p-16 overflow-hidden shadow-sm">
            
        {/* Sectors Sub-section */}
            <div id="sectors" className="mb-20">
              <div className="flex flex-col md:flex-row items-baseline gap-6 mb-12">
                <span className="text-[10px] font-bold tracking-[0.3em] text-brand-primary uppercase shrink-0">Sectors We Cover</span>
                <h2 className="text-3xl md:text-4xl font-serif text-brand-dark tracking-tighter">
                  Built for the Industries <span className="text-slate-400">That Cannot Afford to Lose Track</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <SectorCard 
                  icon={<Construction className="w-5 h-5" />}
                  title="Construction"
                  description="Track plant and tools across active sites to reduce theft and delays."
                />
                <SectorCard 
                  icon={<Hospital className="w-5 h-5" />}
                  title="Hospitals"
                  description="Critical equipment tracking with compliance-grade audit trails."
                />
                <SectorCard 
                  icon={<TrainFront className="w-5 h-5" />}
                  title="Railways"
                  description="Infrastructure and rolling stock management with built-in reporting."
                />
                <SectorCard 
                  icon={<Plane className="w-5 h-5" />}
                  title="Airports"
                  description="Ground support equipment and facility management at terminal scale."
                />
                <SectorCard 
                  icon={<Warehouse className="w-5 h-5" />}
                  title="Warehouses"
                  description="MHE, racking, and facility assets tracked from receipt to retirement."
                />
              </div>
            </div>

            <div className="w-full h-px bg-slate-200/60 mb-16" />

            {/* Client Applications Sub-section */}
            <div>
              <div className="flex flex-col md:flex-row items-baseline gap-6 mb-12">
                <span className="text-[10px] font-bold tracking-[0.3em] text-brand-primary uppercase shrink-0">Client Applications</span>
                <h2 className="text-3xl md:text-4xl font-serif text-brand-dark tracking-tighter">
                  The Organisations <span className="text-slate-400">We Are Built For</span>
                </h2>
                <p className="text-slate-500 text-xs font-medium md:ml-auto max-w-sm">
                  From large-scale facilities management contractors to specialist logistics and infrastructure operators.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <ClientCard 
                  category="Facilities Management"
                  title="Large-Scale FM Contractors"
                  description="Complete visibility across multi-client, multi-site portfolios — helping you deliver a consistent, audit-ready service at scale."
                  image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
                />
                <ClientCard 
                  category="Healthcare"
                  title="NHS Trusts & Private Hospitals"
                  description="Maintain HTM compliance and track critical medical equipment to ensure nothing is misplaced in high-stakes clinical environments."
                  image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
                />
                <ClientCard 
                  category="Logistics & Warehousing"
                  title="Distribution & Logistics"
                  description="Track MHE, forklifts, and equipment across multiple distribution centres — reducing downtime and improving efficiency."
                  image="https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=800&auto=format&fit=crop"
                />
                <ClientCard 
                  category="Infrastructure"
                  title="Rail, Transport & Public Sector"
                  description="Rigorous compliance reporting and lifecycle accountability for operators of rail and large-scale public infrastructure."
                  image="https://images.unsplash.com/photo-1529655683826-aba9b3e77383?q=80&w=800&auto=format&fit=crop"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Approach Section - Eye-catching & Sequential */}
        <section className="py-24 bg-brand-dark text-white rounded-[3.5rem] mx-4 md:mx-8 my-16 relative overflow-hidden">
          {/* Softer background accents */}
          <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-primary/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-1/4 -left-24 w-64 h-64 bg-brand-primary/5 blur-[100px] rounded-full" />
          </div>
          
          <div className="max-w-7xl mx-auto px-8 md:px-16 relative z-10">
            <div className="max-w-3xl mb-16">
              <span className="text-[10px] font-bold tracking-[0.4em] text-brand-primary uppercase mb-6 block">Our Approach</span>
              <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight tracking-tighter">
                Four Stages to Complete <br />
                <span className="italic text-brand-primary">Asset Intelligence</span>
              </h2>
              <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-2xl">
                A structured methodology that transforms disconnected asset data into clear, actionable operational insight.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
              <StepItem 
                number="01"
                icon={<QrCode className="w-8 h-8" />}
                title="Capture"
                description="Tag and register every asset — physical tagging combined with IoT sensor onboarding for a complete inventory."
              />
              <StepItem 
                number="02"
                icon={<Activity className="w-8 h-8" />}
                title="Monitor"
                description="Track location, condition, utilisation, and status continuously — across every building and zone."
              />
              <StepItem 
                number="03"
                icon={<Cpu className="w-8 h-8" />}
                title="Analyse"
                description="Our AI processes data to surface patterns, predict failures, and identify cost-saving opportunities automatically."
              />
              <StepItem 
                number="04"
                icon={<Zap className="w-8 h-8" />}
                title="Act"
                description="Trigger work orders, escalate faults, and generate compliance reports with zero manual overhead."
              />
            </div>
          </div>
        </section>

        {/* Financial Case Section - Interactive Measurable Returns */}
        <section id="benefits" className="py-24 px-4 md:px-8 relative overflow-hidden bg-brand-light/30">
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="mb-20">
              <span className="text-[10px] font-bold tracking-[0.4em] text-brand-primary uppercase mb-6 block">Financial Case</span>
              <h2 className="text-5xl md:text-6xl font-serif text-brand-dark mb-8 tracking-tighter leading-tight">
                Where You Will See <br />
                <span className="italic">Measurable Returns</span>
              </h2>
              <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-2xl">
                Adopting our platform creates tangible, quantifiable improvements across your operational cost base — typically within the first quarter of deployment.
              </p>
            </div>

            <div className="space-y-10">
              <MetricBar 
                icon={<Wrench className="w-5 h-5" />} 
                label="Preventive Maintenance Efficiency" 
                value="20-35%" 
                progress={35} 
              />
              <MetricBar 
                icon={<Timer className="w-5 h-5" />} 
                label="Response & Resolution Speed" 
                value="3-4x Faster" 
                progress={85} 
              />
              <MetricBar 
                icon={<ClipboardList className="w-5 h-5" />} 
                label="Manual Admin & Paperwork" 
                value="Up to 70%" 
                progress={70} 
              />
              <MetricBar 
                icon={<Box className="w-5 h-5" />} 
                label="Asset Loss & Misplacement" 
                value="Near Elimination" 
                progress={95} 
              />
              <MetricBar 
                icon={<Zap className="w-5 h-5" />} 
                label="Energy & Utility Waste" 
                value="10-20%" 
                progress={25} 
              />
              <MetricBar 
                icon={<BarChart3 className="w-5 h-5" />} 
                label="Audit & Compliance Preparation Time" 
                value="75-90%" 
                progress={90} 
              />
            </div>
          </div>
        </section>

        {/* Supporting Materials Section */}
        <section className="py-24 px-4 md:px-8 bg-brand-light/30 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-20">
              <span className="text-[10px] font-bold tracking-[0.4em] text-brand-primary uppercase mb-6 block">Supporting Materials</span>
              <h2 className="text-5xl md:text-6xl font-serif text-brand-dark mb-8 tracking-tighter leading-tight">
                What We Can Provide <br />
                <span className="italic text-brand-primary">to Support Your Decision</span>
              </h2>
              <p className="text-slate-500 text-lg font-medium leading-relaxed">
                Detailed documentation and tailored materials available on request — to help your stakeholders evaluate confidently.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <MaterialCard 
                category="Proposal"
                title="Tailored Commercial Proposal for Your Organisation"
                description="A bespoke pricing and implementation proposal prepared specifically around your asset portfolio, sites, and operational requirements."
                action="Request Proposal"
              />
              <MaterialCard 
                category="Technical"
                title="Platform Architecture & Integration Guide"
                description="Technical documentation covering API connectivity, IoT sensor compatibility, BMS integration, and data security standards for your IT team."
                action="Request Document"
              />
              <MaterialCard 
                category="ROI"
                title="Return on Investment Model"
                description="A worked financial model showing projected cost savings, efficiency gains, and payback period based on organisations of comparable size and complexity."
                action="Request Model"
              />
              <MaterialCard 
                category="Implementation"
                title="Phased Rollout & Onboarding Plan"
                description="A clear, low-disruption deployment plan — from initial site survey and asset tagging through to full go-live and team training."
                action="Request Plan"
              />
              <MaterialCard 
                category="Compliance"
                title="Regulatory & Audit Readiness Overview"
                description="How our platform supports UK regulatory compliance requirements across FM, healthcare, transport, and construction sectors."
                action="Request Overview"
              />
              <MaterialCard 
                category="Security"
                title="Data Security & GDPR Compliance Pack"
                description="Full documentation of our data handling, encryption, access controls, and GDPR compliance measures — suitable for your DPO and legal team."
                action="Request Pack"
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 md:px-8 relative overflow-hidden rounded-[3.5rem] mx-4 md:mx-8 mb-16 group">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=2670" 
              alt="London City" 
              className="w-full h-full object-cover grayscale opacity-20 transition-transform duration-[20s] ease-linear group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-brand-light/40 backdrop-blur-[1px]" />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="mb-20">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[10px] font-bold tracking-[0.4em] text-brand-primary uppercase block">About Blue Planet Technologies</span>
                <img 
                  src="https://flagcdn.com/w40/gb.png" 
                  alt="UK Flag" 
                  className="w-5 h-auto rounded-[2px] shadow-sm border border-white/50"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="text-5xl md:text-6xl font-serif text-brand-dark mb-8 tracking-tighter leading-tight">
                Redefining How Organisations <br />
                <span className="italic text-brand-primary">Manage Physical Assets</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  Blue Planet Technologies builds intelligent asset tracking software for multi-site organisations. Our platform is purpose-built for operational complexity — where efficiency and compliance matter most.
                </p>
                <p className="text-slate-600 text-base font-medium leading-relaxed">
                  We work in partnership with our clients — tailoring the platform to your specific estate and systems. We don't just provide software; we deliver long-term operational improvements.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <AboutFeature 
                title="Genuine Partnership"
                description="We configure the platform around your estate and workflows — not the other way round. Dedicated UK-based account management from day one."
              />
              <AboutFeature 
                title="Rapid Deployment"
                description="Sites go live in under 48 hours. No lengthy IT projects, no rip-and-replace — we integrate with what you already have."
              />
              <AboutFeature 
                title="AI at the Core"
                description="Predictive maintenance, anomaly detection, and intelligent work order routing — built in from the outset, not bolted on later."
              />
              <AboutFeature 
                title="Measurable Outcomes"
                description="We commit to clear, agreed performance metrics — and provide the reporting tools to demonstrate results to your board and stakeholders."
              />
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-32 text-center px-4 md:px-8 border-t border-brand-dark/5">
          <div className="max-w-4xl mx-auto">
            <span className="text-[10px] font-bold tracking-[0.4em] text-brand-primary uppercase mb-8 block">Next Steps</span>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-dark tracking-tighter mb-12 leading-tight">
              Let Us Show You <br />
              <span className="italic text-brand-primary">What This Looks Like</span> <br />
              for Your Organisation
            </h2>
            <p className="text-slate-500 text-lg font-medium leading-relaxed mb-16 max-w-2xl mx-auto">
              We would welcome the opportunity to walk you through a live demonstration of the platform — using your own asset types and operational scenarios — and to provide a tailored proposal for your consideration.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="px-10 py-5 bg-brand-primary text-white font-medium rounded-full hover:scale-105 transition-all duration-300 shadow-xl shadow-brand-primary/20">
                Schedule a Demonstration
              </button>
              <button className="px-10 py-5 bg-white border border-brand-dark/10 text-brand-dark font-medium rounded-full hover:bg-brand-light transition-all duration-300">
                Send Us Your Requirements
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col w-fit ${className}`}>
      <div className="flex items-center">
        <span className="font-sans font-black text-2xl md:text-3xl tracking-[-0.04em] leading-none bg-gradient-to-b from-[#00529b] to-[#003366] bg-clip-text text-transparent">
          BLUE PLANET
        </span>
      </div>
      <div className="flex items-center gap-2 mt-1 w-full">
        <div className="h-[1px] flex-grow bg-[#00529b]/40" />
        <span className="font-sans font-bold text-[8px] md:text-[10px] tracking-[0.3em] text-[#00529b] uppercase leading-none">
          Technologies
        </span>
        <div className="h-[1px] flex-grow bg-[#00529b]/40" />
      </div>
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`flex items-center justify-between mx-auto w-full sticky top-4 z-[100] transition-all duration-300 ease-in-out px-8 ${scrolled ? 'bg-white shadow-lg rounded-[2.5rem] py-4 border border-slate-100 max-w-[1300px]' : 'bg-transparent py-8 max-w-[1400px]'}`}>
      <div className="flex items-center group cursor-pointer">
        <Logo className={scrolled ? "scale-90 origin-left" : ""} />
      </div>
      
      <div className="hidden lg:flex items-center gap-10">
        {[
          { name: 'How it works', id: 'how-it-works' },
          { name: 'Platform', id: 'platform' },
          { name: 'Sectors', id: 'sectors' },
          { name: 'Benefits', id: 'benefits' },
          { name: 'About', id: 'about' }
        ].map((item) => (
          <a key={item.name} href={`#${item.id}`} className="text-sm font-bold text-slate-500 hover:text-brand-dark transition-colors uppercase tracking-widest">
            {item.name}
          </a>
        ))}
      </div>

      <button className="bg-brand-primary/10 text-brand-primary px-6 py-3 rounded-full text-sm font-extrabold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all">
        Request Demo
      </button>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative h-[80vh] min-h-[600px] contained-hero flex items-end p-8 md:p-16">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2626&auto=format&fit=crop" 
          alt="Modern City" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full mb-8 border border-white/20">
            <div className="w-2 h-2 rounded-full bg-brand-primary" />
            <span className="text-[10px] font-bold text-white tracking-[0.2em] uppercase">Innovating Lifecycle Management</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold text-white leading-[0.85] tracking-tighter mb-8">
            Know Where Every <br />
            Asset <span className="text-brand-primary">Is.</span> Always.
          </h1>

          <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mb-12 leading-relaxed">
            Blue Planet Technologies delivers an intelligent, AI-driven platform that gives your operations team complete, real-time visibility over every physical asset.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <button className="bg-white text-brand-dark px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-brand-primary-light transition-colors group">
              EXPLORE PLATFORM <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-colors">
              SEE IN ACTION
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Info Boxes */}
      <div className="absolute bottom-16 right-16 hidden xl:block">
        <div className="glass p-6 rounded-[2rem] max-w-[200px]">
          <div className="w-10 h-10 bg-brand-primary/20 rounded-full flex items-center justify-center mb-4">
            <Activity className="w-5 h-5 text-brand-primary" />
          </div>
          <p className="text-white text-sm font-medium leading-tight">
            Real-time tracking for every floor, every site, every shift.
          </p>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description, image }: { icon: React.ReactNode, title: string, description: string, image: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-slate-200">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute top-4 right-4 bg-white p-3 rounded-2xl shadow-xl">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-display font-bold mb-2 tracking-tight">{title}</h3>
      <p className="text-slate-500 leading-relaxed font-medium text-sm">{description}</p>
    </motion.div>
  );
}

function StatDisplay({ label, value, subtext, trend }: { label: string, value: string, subtext: string, trend: number }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 italic relative overflow-hidden group">
      <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-2">{label}</div>
      <div className="text-4xl font-display font-black text-brand-dark mb-1">{value}</div>
      <p className="text-xs text-slate-500 font-medium leading-tight mb-4">{subtext}</p>
      
      <div className={`text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 w-fit ${trend > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
        {trend > 0 ? '+' : ''}{trend}% vs last month
      </div>

      <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-brand-primary/5 rounded-full blur-2xl group-hover:bg-brand-primary/10 transition-colors" />
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-50 py-24 px-8 border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-20">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <Logo />
            </div>
            <p className="text-slate-500 max-w-sm font-medium mb-10 leading-relaxed">
              Intelligent asset tracking and management software for organisations that operate at scale across the United Kingdom and beyond.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-primary hover:border-brand-primary transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-primary hover:border-brand-primary transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-primary hover:border-brand-primary transition-all duration-300">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] text-brand-primary mb-8">Platform</h4>
            <ul className="space-y-4">
              {['Asset Tracking', 'Work Orders', 'IoT Connect', 'Analytics', 'Compliance'].map(l => (
                <li key={l}><a href="#" className="text-sm font-bold text-slate-500 hover:text-brand-dark transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] text-brand-primary mb-8">Sectors</h4>
            <ul className="space-y-4">
              {['Construction', 'Healthcare', 'Railways', 'Airports', 'Warehousing'].map(l => (
                <li key={l}><a href="#" className="text-sm font-bold text-slate-500 hover:text-brand-dark transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] text-brand-primary mb-8">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Contact', 'Privacy Policy', 'Terms of Use', 'GDPR'].map(l => (
                <li key={l}><a href="#" className="text-sm font-bold text-slate-500 hover:text-brand-dark transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 gap-6">
          <p className="font-serif font-black text-8xl md:text-[180px] leading-none opacity-[0.02] select-none absolute bottom-0 left-0 pointer-events-none">BLUE PLANET</p>
          <div className="text-[10px] font-bold tracking-widest uppercase">© 2026 BLUE PLANET TECHNOLOGIES. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-10 text-[10px] font-bold tracking-widest uppercase mb-10 md:mb-0">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Badge({ icon, text }: { icon: any, text: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm">
      <span className="text-brand-primary">{icon}</span>
      <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{text}</span>
    </div>
  );
}

function StepCard({ number, icon, title, description }: { number: string, icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative group text-left h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-10">
        <div className="w-16 h-16 bg-brand-primary/5 rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-500 shadow-sm">
          {icon}
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase group-hover:text-brand-primary transition-colors">STEP</span>
          <span className="text-3xl font-serif text-brand-dark/20 group-hover:text-brand-primary transition-colors leading-none">{number}</span>
        </div>
      </div>
      
      <h3 className="text-2xl font-serif text-brand-dark mb-5 tracking-tight">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed font-medium mb-8 flex-grow">{description}</p>
      
      {/* Decorative Progress Bar */}
      <div className="h-1 w-full bg-slate-50 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-full bg-brand-primary/20 group-hover:bg-brand-primary/40 transition-colors"
        />
      </div>
    </motion.div>
  );
}

const features = [
  { icon: <Search />, title: "Real-Time Tracking", description: "Instantly locate assets via dynamic QR codes.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800" },
  { icon: <Activity />, title: "Predictive Health", description: "AI-driven forecasts to reduce emergency repairs.", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" },
  { icon: <BarChart3 />, title: "Smart Intelligence", description: "Optimize usage and reduce overhead with data.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" },
  { icon: <Eye />, title: "Visual Inspection", description: "Detect wear using advanced image recognition.", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800" },
  { icon: <MessageSquare />, title: "AI Assistant", description: "Query your portfolio in plain English.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
  { icon: <ShieldAlert />, title: "Anomaly Logic", description: "Real-time risk identifying for anomaly detection.", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800" },
  { icon: <FileText />, title: "Digitized Capture", description: "Extract doc data instantly with smart OCR.", image: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=800" },
  { icon: <Rocket />, title: "Value Analytics", description: "Strategic insights for replacement cycles.", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800" },
];

function FeatureBox({ icon, title, description, image }: { icon: React.ReactNode, title: string, description: string, image: string, key?: React.Key }) {
  const [imageError, setImageError] = React.useState(false);

  return (
    <div className="w-[320px] h-[340px] bg-white rounded-[2rem] p-4 flex flex-col relative group overflow-hidden border border-slate-100 shadow-sm">
      <div className="relative w-full h-[180px] rounded-[1.5rem] overflow-hidden mb-4 bg-slate-50">
        {!imageError ? (
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-slate-100 flex items-center justify-center">
            <div className="opacity-20">{icon}</div>
          </div>
        )}
        <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-xl flex items-center justify-center text-brand-primary shadow-sm z-20">
          {icon}
        </div>
      </div>
      
      <div className="px-4">
        <h3 className="text-xl font-display font-medium text-brand-dark mb-1 tracking-tight">{title}</h3>
        <p className="text-slate-500 font-medium leading-snug text-xs whitespace-normal">{description}</p>
      </div>

      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowRight className="w-4 h-4 text-brand-primary" />
      </div>
    </div>
  );
}

function BenefitItem({ value, label, icon }: { value: string, label: string, icon: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="mb-6 text-brand-primary opacity-60">
        {icon}
      </div>
      <div className="text-5xl md:text-6xl font-serif text-brand-dark mb-4 tracking-tighter">
        {value}
      </div>
      <div className="text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase max-w-[180px] leading-relaxed">
        {label}
      </div>
    </div>
  );
}

function ModuleCard({ 
  icon, 
  title, 
  description, 
  className, 
  accent, 
  footer,
  isInline = false 
}: { 
  icon: React.ReactNode, 
  title: string, 
  description: string, 
  className?: string, 
  accent: string,
  footer?: React.ReactNode,
  isInline?: boolean
}) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className={`bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm flex flex-col justify-between group transition-all hover:shadow-md relative overflow-hidden ${className}`}
    >
      <div className={`${isInline ? 'flex items-start gap-6' : ''}`}>
        <div className={`w-14 h-14 ${accent} rounded-2xl flex items-center justify-center mb-6 shrink-0`}>
          {icon}
        </div>
        
        <div>
          <h3 className={`font-serif text-brand-dark leading-tight tracking-tight mb-3 ${isInline ? 'text-xl' : 'text-2xl'}`}>
            {title}
          </h3>
          <p className="text-slate-500 text-sm font-medium leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {footer && (
        <div className="mt-8 pt-6 border-t border-slate-50">
          {footer}
        </div>
      )}

      <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowRight className="w-4 h-4 text-slate-300" />
      </div>
    </motion.div>
  );
}

function SectorCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="bg-white border border-slate-100 p-6 rounded-[2rem] hover:shadow-sm transition-all group h-full"
    >
      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-colors mb-4">
        {icon}
      </div>
      <h3 className="font-serif text-brand-dark text-lg mb-2 tracking-tight group-hover:text-brand-primary transition-colors">
        {title}
      </h3>
      <p className="text-slate-500 text-xs font-medium leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

function ClientCard({ category, title, description, image }: { category: string, title: string, description: string, image: string }) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm flex flex-col group h-full"
    >
      <div className="h-40 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-[9px] font-bold tracking-[0.2em] text-brand-primary uppercase mb-2 block">{category}</span>
        <h3 className="font-serif text-brand-dark text-lg mb-3 tracking-tight leading-tight">
          {title}
        </h3>
        <p className="text-slate-500 text-xs font-medium leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function StepItem({ number, icon, title, description }: { number: string, icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: parseInt(number) * 0.1 }}
      className="relative group h-full"
    >
      <div className="flex flex-col h-full bg-white/[0.03] border border-white/10 rounded-[2rem] p-8 hover:bg-white/[0.05] transition-all duration-500 relative overflow-hidden">
        {/* Step Number Indicator */}
        <div className="absolute top-6 right-8 text-5xl font-serif text-white/10 group-hover:text-brand-primary/20 transition-all duration-500 select-none">
          {number}
        </div>

        <div className="mb-10 w-14 h-14 bg-brand-primary/10 border border-brand-primary/20 rounded-xl flex items-center justify-center text-brand-primary group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-brand-dark transition-all duration-500">
          {icon}
        </div>
        
        <div>
          <h3 className="text-2xl font-serif text-white mb-4 tracking-tight group-hover:text-brand-primary transition-colors">
            {title}
          </h3>
          <p className="text-slate-400 text-sm font-medium leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function AboutFeature({ title, description }: { title: string, description: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-8 rounded-3xl bg-white border border-brand-dark/10 hover:border-brand-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-brand-primary/5 group"
    >
      <div className="w-1.5 h-6 bg-brand-primary/20 group-hover:bg-brand-primary transition-colors mb-6 rounded-full" />
      <h4 className="text-brand-dark font-serif text-xl mb-4 tracking-tight leading-tight">{title}</h4>
      <p className="text-slate-500 text-sm font-medium leading-relaxed">{description}</p>
    </motion.div>
  );
}

function MaterialCard({ category, title, description, action }: { category: string, title: string, description: string, action: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col p-8 bg-white border border-brand-dark/10 rounded-3xl hover:border-brand-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-brand-primary/5"
    >
      <div className="mb-6 flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-[0.2em] text-brand-primary uppercase">
          {category}
        </span>
        <div className="w-8 h-8 rounded-full bg-brand-dark/5 flex items-center justify-center text-brand-dark/20 group-hover:text-brand-primary group-hover:bg-brand-primary/10 transition-all duration-500">
          <FileText className="w-4 h-4" />
        </div>
      </div>
      
      <h3 className="text-xl font-serif text-brand-dark mb-4 tracking-tight leading-tight group-hover:text-brand-primary transition-colors duration-500">
        {title}
      </h3>
      
      <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 flex-grow">
        {description}
      </p>
      
      <button className="flex items-center gap-2 text-brand-dark font-bold text-sm tracking-tight hover:gap-4 transition-all duration-300 group/btn">
        {action}
        <ChevronRight className="w-4 h-4 text-brand-primary" />
      </button>
    </motion.div>
  );
}

function MetricBar({ icon, label, value, progress }: { icon: React.ReactNode, label: string, value: string, progress: number }) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="text-brand-dark/30 group-hover:text-brand-primary transition-colors duration-500">
            {icon}
          </div>
          <span className="text-base md:text-lg font-medium text-brand-dark/70 group-hover:text-brand-dark transition-colors duration-500">
            {label}
          </span>
        </div>
        <span className="font-sans text-brand-primary font-bold text-lg md:text-xl tracking-tight">
          {value}
        </span>
      </div>
      <div className="relative h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${progress}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="absolute h-full bg-brand-primary rounded-full group-hover:bg-brand-dark transition-colors duration-500"
        />
      </div>
    </div>
  );
}
