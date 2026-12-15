import {
  Code2,
  Megaphone,
  CheckCircle2,
  ArrowUpRight,
  Mail,
  Sparkles,
  Layers,
  Rocket,
  Terminal,
  ArrowRight,
  Video,
  Clock,
  type LucideIcon
} from 'lucide-react'

interface ProofLink {
  label: string
  href: string
  icon?: 'sparkles' | 'video' | 'code'
}

interface ServicePillar {
  id: string
  badge: string
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
  accentText: string
  accentBg: string
  accentBorder: string
  deliverables: string[]
  tags: string[]
  proofLinks: ProofLink[]
  ctaLabel: string
  ctaSubject: string
}

interface EngagementModel {
  id: string
  title: string
  badge: string
  cadence: string
  description: string
  highlights: string[]
  featured?: boolean
  ctaSubject: string
}

interface WorkflowStep {
  step: string
  title: string
  description: string
}

const CONTACT_EMAIL = 'roel@rjviernes.tech'

const servicePillars: ServicePillar[] = [
  {
    id: 'web-software-dev',
    badge: 'Engineering',
    title: 'Web & Software Development',
    subtitle: 'Full-Stack Web Apps, Mobile MVPs & Automation',
    description:
      'Clean, fast, production-ready software tailored to your business goals—from high-converting websites and custom CMS storefronts to native mobile MVPs and internal workflow tools.',
    icon: Code2,
    accentText: 'text-indigo-400',
    accentBg: 'bg-indigo-500/10',
    accentBorder: 'border-indigo-500/25',
    deliverables: [
      'Custom responsive websites, portfolios & high-converting landing pages',
      'Full-stack web apps, CMS & e-commerce storefronts (React, Sanity, Firebase)',
      'Cross-platform mobile MVPs & Android apps powered by Capacitor',
      'Custom dashboards, data tooling & Python workflow automation'
    ],
    tags: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'Sanity CMS',
      'Python',
      'Capacitor / Mobile'
    ],
    proofLinks: [
      { label: 'View Projects', href: '#projects', icon: 'code' },
      { label: 'Sincerely Showcase', href: '#sincerely', icon: 'sparkles' }
    ],
    ctaLabel: 'Inquire About Dev Work',
    ctaSubject: 'Freelance Inquiry: Web & Software Development'
  },
  {
    id: 'social-content-creation',
    badge: 'Creative & Growth',
    title: 'Social Media Management, Coordination & Content Creation',
    subtitle: 'Short-Form Video, UGC & Campaign Execution',
    description:
      'Authentic, story-driven digital content and hands-on social coordination designed to grow brand presence, boost audience engagement, and turn views into loyal followers.',
    icon: Megaphone,
    accentText: 'text-rose-400',
    accentBg: 'bg-rose-500/10',
    accentBorder: 'border-rose-500/25',
    deliverables: [
      'Short-form video production & UGC (Instagram Reels, TikTok, YouTube Shorts)',
      'End-to-end social media management, scheduling & content calendars',
      'Campaign coordination, creative scripting, filming & post-production editing',
      'Audience engagement tracking & performance analytics reporting'
    ],
    tags: [
      'Instagram Reels',
      'TikTok',
      'YouTube',
      'UGC Creation',
      'Content Strategy',
      'Campaign Coordination'
    ],
    proofLinks: [{ label: 'Watch Video Portfolio', href: '#videos', icon: 'video' }],
    ctaLabel: 'Inquire About Social & Content',
    ctaSubject: 'Freelance Inquiry: Social Media & Content Creation'
  }
]

const engagementModels: EngagementModel[] = [
  {
    id: 'project-based',
    title: 'Project-Based',
    badge: 'Fixed Scope',
    cadence: 'Custom Quote • Milestone Delivery',
    description:
      'Ideal for businesses or creators who need a clearly defined deliverable built or produced from start to finish.',
    highlights: [
      'Custom websites, landing pages, or mobile MVPs',
      'Targeted UGC video batches or launch campaign shoots',
      'Clear milestones, timeline & handover documentation'
    ],
    ctaSubject: 'Freelance Scope Request: Project-Based'
  },
  {
    id: 'monthly-retainer',
    title: 'Monthly Retainer',
    badge: 'Ongoing Support',
    cadence: 'Monthly Retainer • Flexible Hours',
    description:
      'Consistent, reliable execution for brands needing ongoing social presence, fresh content, or continuous engineering.',
    highlights: [
      'Monthly content calendars, filming, editing & posting',
      'Active community management & performance reporting',
      'Ongoing feature updates, bug fixes & site maintenance'
    ],
    ctaSubject: 'Freelance Scope Request: Monthly Retainer'
  },
  {
    id: 'hybrid-bundle',
    title: 'Hybrid Tech + Content Bundle',
    badge: 'Unique Bundle',
    cadence: 'Tailored Package • Full Launch',
    description:
      'Pair software engineering with creative marketing—get your product built and launch it with ready-to-post content.',
    highlights: [
      'Website, storefront, or app build + launch landing page',
      'Launch-ready Reels, UGC & brand storytelling assets',
      'Unified campaign coordination & tracking setup'
    ],
    featured: true,
    ctaSubject: 'Freelance Scope Request: Hybrid Tech + Content Bundle'
  }
]

const workflowSteps: WorkflowStep[] = [
  {
    step: '01',
    title: 'Discovery',
    description: 'Align on your goals, audience, technical needs, and creative direction.'
  },
  {
    step: '02',
    title: 'Scope & Proposal',
    description: 'Receive a clear roadmap, deliverables list, timeline, and transparent quote.'
  },
  {
    step: '03',
    title: 'Build & Create',
    description: 'Iterative development or content production with regular checkpoints.'
  },
  {
    step: '04',
    title: 'Launch & Support',
    description: 'Smooth deployment or rollout with analytics review and post-launch care.'
  }
]

const buildMailtoHref = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`

export default function Freelance() {
  return (
    <section className="py-24 bg-[#0a0b10] relative overflow-hidden" id="freelance">
      {/* Ambient radial lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Freelance
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-mono font-semibold tracking-wide">
              <Rocket className="w-3.5 h-3.5" />
              Services
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-consolas font-bold text-white tracking-tight mb-4">
            Freelance Services
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            I partner with founders, startups, and brands to build scalable digital products and craft engaging social media campaigns—bridging structured software engineering with creative storytelling.
          </p>
        </div>

        {/* Two Service Pillar Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {servicePillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.id}
                className="bg-[#111219]/65 backdrop-blur-md border border-white/10 hover:border-indigo-500/30 rounded-2xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 group shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl ${pillar.accentBg} border ${pillar.accentBorder} flex items-center justify-center group-hover:scale-105 transition-transform`}
                    >
                      <Icon className={`w-6 h-6 ${pillar.accentText}`} />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full ${pillar.accentBg} ${pillar.accentText} border ${pillar.accentBorder} text-xs font-mono font-semibold`}
                    >
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-2xl font-consolas font-bold text-white mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className={`text-xs font-mono ${pillar.accentText} mb-4`}>
                    {pillar.subtitle}
                  </p>

                  <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                    {pillar.description}
                  </p>

                  {/* Deliverables */}
                  <div className="space-y-3 mb-6">
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-gray-400">
                      What&apos;s Included
                    </span>
                    <ul className="space-y-2.5">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-gray-300 leading-snug"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 flex-shrink-0 ${pillar.accentText}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Capability / Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-gray-300 text-xs font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Proof Links + Direct Inquiry CTA */}
                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {pillar.proofLinks.map((proof) => (
                      <a
                        key={proof.href}
                        href={proof.href}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 hover:text-white px-3 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
                      >
                        {proof.icon === 'sparkles' && (
                          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        )}
                        {proof.icon === 'video' && (
                          <Video className="w-3.5 h-3.5 text-rose-400" />
                        )}
                        {proof.icon === 'code' && (
                          <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                        )}
                        <span>{proof.label}</span>
                      </a>
                    ))}
                  </div>

                  <a
                    href={buildMailtoHref(pillar.ctaSubject)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs md:text-sm font-semibold shadow-lg shadow-indigo-600/20 transition-all transform hover:-translate-y-0.5"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{pillar.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {/* Engagement Models / Packages */}
        <div className="mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <Layers className="w-5 h-5 text-indigo-400" />
            <h3 className="text-xl md:text-2xl font-consolas font-bold text-white">
              How You Can Work With Me
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {engagementModels.map((model) => (
              <div
                key={model.id}
                className={`rounded-2xl p-6 backdrop-blur-md flex flex-col justify-between transition-all duration-300 ${
                  model.featured
                    ? 'bg-gradient-to-b from-indigo-950/40 via-[#111219]/80 to-[#111219]/80 border border-indigo-500/40 shadow-[0_0_30px_rgba(99,102,241,0.12)] hover:border-indigo-400/60'
                    : 'bg-[#111219]/60 border border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border ${
                        model.featured
                          ? 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30'
                          : 'bg-white/5 text-gray-300 border-white/10'
                      }`}
                    >
                      {model.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-gray-400">
                      <Clock className="w-3 h-3 text-indigo-400" />
                      {model.cadence}
                    </span>
                  </div>

                  <h4 className="text-lg font-consolas font-bold text-white mb-2">
                    {model.title}
                  </h4>
                  <p className="text-xs md:text-sm text-gray-400 leading-relaxed mb-5">
                    {model.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {model.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs md:text-sm text-gray-300"
                      >
                        <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildMailtoHref(model.ctaSubject)}
                  className={`inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                    model.featured
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                      : 'bg-white/[0.04] hover:bg-white/[0.09] text-gray-200 border border-white/10'
                  }`}
                >
                  <span>Request Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow / Process Strip */}
        <div className="bg-[#111219]/80 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md mb-12">
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 text-xs font-mono text-gray-400">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span>freelance_workflow.md</span>
            </div>
            <span className="text-gray-500 hidden sm:inline">From idea to shipped result</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="bg-white/[0.02] border border-white/5 rounded-xl p-4 hover:border-indigo-500/25 transition-colors"
              >
                <span className="inline-block text-xs font-mono font-bold text-indigo-400 mb-2">
                  {item.step} //
                </span>
                <h4 className="text-base font-consolas font-bold text-white mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-gradient-to-r from-indigo-950/40 via-[#111219]/90 to-purple-950/40 border border-white/10 rounded-2xl p-6 md:p-10 backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl md:text-3xl font-consolas font-bold text-white mb-2">
              Have a project or campaign in mind?
            </h3>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              Whether you need a custom web app, an MVP shipped fast, or consistent short-form video and social coordination, let&apos;s map out the scope together.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <a
              href={buildMailtoHref('New Freelance Project Inquiry')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/20 transition-all transform hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              <span>Start a Project Inquiry</span>
            </a>
            <a
              href="#contact_info"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-200 hover:text-white font-medium text-sm border border-white/10 transition-all"
            >
              <span>View Contact Options</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
