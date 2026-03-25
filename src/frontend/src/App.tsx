import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Briefcase,
  CalendarDays,
  Camera,
  ChevronDown,
  Factory,
  FileText,
  Film,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Mic,
  Phone,
  Play,
  Share2,
  Star,
  Users,
  Video,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { ServiceType } from "./backend";
import { useSubmitContact } from "./hooks/useQueries";

const queryClient = new QueryClient();

// Fade-in hook
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// Stable particle data (no array index keys)
const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: `particle-${i}`,
  width: `${16 + (i % 5) * 10}px`,
  height: `${16 + (i % 5) * 10}px`,
  left: `${(i * 8.7) % 90}%`,
  top: `${(i * 13.3) % 85}%`,
  animationDelay: `${i * 0.7}s`,
  animationDuration: `${6 + (i % 4) * 2}s`,
}));

const BTS_ITEMS = Array.from({ length: 6 }, (_, i) => ({
  id: `bts-${i + 1}`,
  idx: i + 1,
  angle: 120 + i * 30,
}));

// Nav links
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Casting", href: "#casting" },
  { label: "BTS", href: "#bts" },
  { label: "Creative Work", href: "#creative" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#home"
            className="font-display font-bold text-2xl teal-text-gradient tracking-wide"
          >
            KARTHIK
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase().replace(/ /g, "_")}.link`}
                className="text-sm font-medium text-foreground/70 hover:text-brand-teal transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className="rounded-full bg-brand-teal text-white hover:bg-brand-teal-dark text-sm px-5"
              data-ocid="nav.get_in_touch.button"
            >
              <a href="#contact">GET IN TOUCH</a>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="nav.menu.toggle"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-border px-4 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/70 hover:text-brand-teal py-1"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          {/* biome-ignore lint/a11y/useValidAnchor: menu close on nav */}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center rounded-full bg-brand-teal text-white w-full mt-2 px-4 py-2 text-sm font-medium hover:bg-brand-teal-dark transition-colors"
          >
            GET IN TOUCH
          </a>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 teal-gradient overflow-hidden"
    >
      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="float-particle"
          style={{
            width: p.width,
            height: p.height,
            left: p.left,
            top: p.top,
            animationDelay: p.animationDelay,
            animationDuration: p.animationDuration,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="space-y-6 z-10">
            <div className="inline-flex items-center gap-2 bg-brand-teal/10 text-brand-teal border border-brand-teal/20 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
              <Star size={12} fill="currentColor" /> Welcome to my Portfolio
            </div>
            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-tight text-foreground">
              I'M <span className="teal-text-gradient">KARTHIK.</span>
            </h1>
            <p className="text-lg font-semibold text-foreground/60 tracking-wide">
              Production Manager&nbsp;|&nbsp;Actor&nbsp;|&nbsp;Voice Artist
            </p>
            <p className="text-base text-foreground/60 max-w-lg leading-relaxed">
              Bringing stories to life with over 10 years of experience in TVCs,
              corporate films, social media content, acting, and voice artistry.
              Based in Chennai, crafting content that connects.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                data-ocid="hero.portfolio.button"
                className="rounded-full bg-brand-teal text-white hover:bg-brand-teal-dark px-7 py-3 font-semibold shadow-teal"
              >
                <a href="#portfolio">My Work</a>
              </Button>
              <Button
                asChild
                data-ocid="hero.contact.button"
                variant="outline"
                className="rounded-full border-brand-teal text-brand-teal hover:bg-brand-teal/10 px-7 py-3 font-semibold"
              >
                <a href="#contact">Contact Me</a>
              </Button>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                data-ocid="hero.instagram.link"
                className="p-2.5 rounded-full bg-white border border-border hover:border-brand-teal hover:text-brand-teal transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                data-ocid="hero.linkedin.link"
                className="p-2.5 rounded-full bg-white border border-border hover:border-brand-teal hover:text-brand-teal transition-all"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Right — profile image */}
          <div className="flex justify-center lg:justify-end z-10">
            <div className="relative">
              <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full ring-pulse overflow-hidden border-4 border-white shadow-teal-lg">
                <img
                  src="https://drive.google.com/thumbnail?id=1_aQXIPMbeaAXs6bTuIJklq0sEZd8Nidp&sz=w1000"
                  alt="Karthik - Production Manager, Actor, Voice Artist"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-3 rounded-full border-2 border-brand-teal/30 pointer-events-none" />
              <div className="absolute -inset-6 rounded-full border border-brand-teal/15 pointer-events-none" />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl px-4 py-2.5 shadow-teal">
                <p className="text-xs text-brand-teal font-semibold">
                  10+ Years
                </p>
                <p className="text-xs text-foreground/60">Experience</p>
              </div>
              <div className="absolute -top-4 -right-4 glass-card rounded-2xl px-4 py-2.5 shadow-teal">
                <p className="text-xs text-brand-teal font-semibold">100+</p>
                <p className="text-xs text-foreground/60">Projects</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16">
          <a
            href="#about"
            className="flex flex-col items-center gap-1 text-brand-teal/60 hover:text-brand-teal"
          >
            <span className="text-xs font-medium tracking-widest uppercase">
              Scroll
            </span>
            <ChevronDown size={18} className="scroll-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const ref = useFadeIn();
  const skills = [
    "Production Management",
    "Acting",
    "Voice Over",
    "Talent Coordination",
    "Commercial Production",
    "Content Strategy",
    "Creative Collaboration",
  ];
  const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "100+", label: "Projects" },
    { value: "50+", label: "Clients" },
    { value: "4", label: "Specializations" },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="fade-in grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left */}
          <div className="space-y-6">
            <div className="relative">
              <img
                src="https://drive.google.com/thumbnail?id=1p-iZ3hZ0cURVKnz1TSfWCgWNSSmq3JWj&sz=w1000"
                alt="About Karthik"
                className="rounded-2xl w-full object-cover shadow-teal-lg"
                style={{ maxHeight: 440 }}
              />
            </div>
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="glass-card rounded-2xl p-4 text-center"
                >
                  <p className="font-display font-extrabold text-3xl teal-text-gradient">
                    {s.value}
                  </p>
                  <p className="text-sm text-foreground/60 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-brand-teal uppercase tracking-widest">
                About Me
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mt-2">
                Crafting Stories,{" "}
                <span className="teal-text-gradient">Building Brands</span>
              </h2>
            </div>
            <p className="text-foreground/60 leading-relaxed">
              Hi, I'm Karthik — a multidisciplinary creative professional based
              in Chennai, Tamil Nadu. With over 10 years of industry experience,
              I specialize in end-to-end production management for TVCs,
              corporate films, and social media commercial content.
            </p>
            <p className="text-foreground/60 leading-relaxed">
              Beyond the camera, I'm an actor and voice artist, lending my
              presence and voice to Tamil and English productions. My passion
              lies in bringing authentic stories to life — from pre-production
              planning to final delivery — always with a creative edge.
            </p>
            <div>
              <p className="text-sm font-semibold text-foreground mb-3">
                Core Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-brand-teal-light text-brand-teal-dark text-xs font-semibold px-3 py-1.5 rounded-full border border-brand-teal/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <Button
              asChild
              className="rounded-full bg-brand-teal text-white hover:bg-brand-teal-dark mt-2"
            >
              <a href="#contact">Work With Me</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function VideoCard({
  title,
  description,
}: { title: string; description: string }) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:shadow-teal-lg transition-all duration-300">
      {/* 16:9 thumbnail */}
      <div className="relative aspect-video bg-gradient-to-br from-brand-teal/20 to-brand-teal-dark/30 flex items-center justify-center">
        <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-teal group-hover:scale-110 transition-transform">
          <Play
            size={22}
            className="text-brand-teal ml-1"
            fill="currentColor"
          />
        </div>
        <div className="absolute inset-0 bg-brand-teal/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-foreground text-sm">{title}</h4>
        <p className="text-xs text-foreground/50 mt-1">{description}</p>
      </div>
    </div>
  );
}

function PortfolioSubsection({
  icon,
  title,
  description,
  cards,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  cards: { title: string; description: string }[];
}) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-brand-teal">{icon}</span>
        <h3 className="font-display font-bold text-xl text-foreground">
          {title}
        </h3>
        <div className="flex-1 h-px bg-border" />
      </div>
      <p className="text-sm text-foreground/60 mb-6">{description}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <VideoCard
            key={card.title}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </div>
  );
}

function PortfolioSection() {
  const ref = useFadeIn();
  return (
    <section id="portfolio" className="py-20 bg-brand-teal-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-brand-teal uppercase tracking-widest">
              My Work
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mt-2">
              Portfolio
            </h2>
          </div>

          {/* TVC */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Film size={20} className="text-brand-teal" />
              <h3 className="font-display font-bold text-xl text-foreground">
                TVC
              </h3>
              <div className="flex-1 h-px bg-border" />
            </div>
            <p className="text-sm text-foreground/60 mb-6">
              Transforming brand concepts into compelling television
              commercials. From script to screen, I manage every aspect of
              production with precision and creativity.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <VideoCard
                title="Brand Commercial 1"
                description="30-sec TVC | Production Manager"
              />
              <VideoCard
                title="Brand Commercial 2"
                description="45-sec TVC | Production Manager"
              />
              <VideoCard
                title="Product Launch Campaign"
                description="60-sec TVC | Production Manager"
              />
            </div>
          </div>

          {/* Corporate Films */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Video size={20} className="text-brand-teal" />
              <h3 className="font-display font-bold text-xl text-foreground">
                Corporate Films
              </h3>
              <div className="flex-1 h-px bg-border" />
            </div>
            <p className="text-sm text-foreground/60 mb-6">
              Professional corporate video production that communicates your
              brand story with clarity and impact. From company profiles to
              training videos.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <VideoCard
                title="Corporate Brand Film"
                description="3-min Brand Film | Director"
              />
              <VideoCard
                title="Company Profile Video"
                description="5-min Profile | Production"
              />
              <VideoCard
                title="Training Video"
                description="8-min Module | Production Manager"
              />
            </div>
          </div>

          {/* Social Media Content */}
          <PortfolioSubsection
            icon={<Share2 size={20} />}
            title="Social Media Content"
            description="Short-form content designed for digital platforms and brand campaigns. Managing fast-paced shoots while ensuring creative direction, talent selection, and production logistics work seamlessly."
            cards={[
              {
                title: "Instagram Reel Campaign",
                description: "Short-form | Production Manager",
              },
              {
                title: "Brand Story Series",
                description: "Digital Series | Creative Direction",
              },
              {
                title: "Product Launch Reel",
                description: "Reels | Production Manager",
              },
            ]}
          />

          {/* Industrial Photo & Video Shoots */}
          <PortfolioSubsection
            icon={<Factory size={20} />}
            title="Industrial Photo & Video Shoots"
            description="High-quality industrial photography and video projects showcasing processes, machinery, and operations with precision and safety compliance."
            cards={[
              {
                title: "Manufacturing Process Video",
                description: "Industrial Film | Production",
              },
              {
                title: "Facility Documentation",
                description: "Photo & Video | Documentation",
              },
              {
                title: "Industrial Product Shoot",
                description: "Product Photography | Production",
              },
            ]}
          />

          {/* Product & E-commerce Photography */}
          <PortfolioSubsection
            icon={<Camera size={20} />}
            title="Product & E-commerce Photography"
            description="Visually compelling product images for both branding and e-commerce platforms, focusing on composition, lighting, and styling to enhance product appeal."
            cards={[
              {
                title: "Product Video 1",
                description: "Product Film | Direction",
              },
              {
                title: "E-commerce Shoot",
                description: "E-commerce | Photography",
              },
              {
                title: "Brand Product Campaign",
                description: "Brand Campaign | Production",
              },
            ]}
          />

          {/* Corporate Events */}
          <PortfolioSubsection
            icon={<CalendarDays size={20} />}
            title="Corporate Events"
            description="Seamless end-to-end corporate event production — from planning to live execution — ensuring smooth coordination across all teams and departments."
            cards={[
              {
                title: "Annual Conference 2024",
                description: "Conference | Event Production",
              },
              {
                title: "Brand Launch Event",
                description: "Brand Launch | Production Manager",
              },
              {
                title: "Corporate Gala",
                description: "Gala | Event Management",
              },
            ]}
          />

          {/* Podcast */}
          <PortfolioSubsection
            icon={<Mic size={20} />}
            title="Podcast"
            description="Visually and technically refined podcast content with clear audio-visual setups, consistent quality, and engaging production standards."
            cards={[
              {
                title: "Podcast Series 1",
                description: "Podcast | Production Manager",
              },
              {
                title: "Interview Production",
                description: "Interview | Audio-Visual",
              },
              {
                title: "Brand Podcast",
                description: "Brand Podcast | Production",
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const ref = useFadeIn();
  const services = [
    {
      id: "production",
      icon: <Briefcase size={24} />,
      title: "Production Management",
      description:
        "End-to-end film production management — from pre-production planning, budgeting, scheduling to final delivery. Ensuring every project runs seamlessly.",
    },
    {
      id: "acting",
      icon: <Star size={24} />,
      title: "Acting",
      description:
        "Professional acting for TVCs, corporate films, short films, and web series. Versatile performances tailored to bring your creative vision to life.",
    },
    {
      id: "voiceover",
      icon: <Mic size={24} />,
      title: "Voice Over",
      description:
        "Expressive Tamil and English voice artistry for commercials, explainer videos, documentaries, and audiobooks. Warm, clear, and versatile tones.",
    },
    {
      id: "talent",
      icon: <Users size={24} />,
      title: "Talent Coordination",
      description:
        "Comprehensive casting and talent management services. Identifying, booking, and coordinating the right artists for your production needs.",
    },
    {
      id: "content",
      icon: <Film size={24} />,
      title: "Content Strategy",
      description:
        "Social media commercial content strategy and production. Crafting content that resonates with audiences and drives engagement for brands.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-brand-teal uppercase tracking-widest">
              What I Offer
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mt-2">
              Services
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.id}
                className="glass-card rounded-2xl p-6 hover:shadow-teal-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-teal-light text-brand-teal flex items-center justify-center mb-4 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                  {s.icon}
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CastingSection() {
  const ref = useFadeIn();
  const items = [
    "Artist Sourcing",
    "Model & Actor Coordination",
    "Influencer Collaborations",
    "Talent Management for Shoots",
  ];

  return (
    <section id="casting" className="py-20 bg-brand-teal-light">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in">
          <h2
            className="font-display font-bold text-3xl sm:text-4xl text-center mb-2"
            style={{
              background: "linear-gradient(135deg, #00CEC9, #25D366)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Casting &amp; Talent Coordination
          </h2>
          <p className="text-center text-foreground/60 mb-4">
            Connecting brands with the right talent
          </p>
          <p className="text-center text-foreground text-lg mb-8 max-w-2xl mx-auto">
            I provide casting support and talent coordination for
            advertisements, Digital marketing campaigns, influencer marketing
            and brands films through a network of actors, models, and creators.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item) => (
              <div
                key={item}
                className="glass-card rounded-2xl p-7 text-center font-medium text-foreground hover:shadow-teal transition-all duration-300"
                style={{ border: "2px solid rgba(0,206,201,0.3)" }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BTSSection() {
  const ref = useFadeIn();
  return (
    <section id="bts" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-brand-teal uppercase tracking-widest">
              Behind the Scenes
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mt-2">
              BTS Gallery
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {BTS_ITEMS.map((item) => (
              <div
                key={item.id}
                data-ocid={`bts.item.${item.idx}`}
                className="aspect-[4/3] rounded-2xl overflow-hidden relative group cursor-pointer"
              >
                <div
                  className="w-full h-full flex flex-col items-center justify-center"
                  style={{
                    background: `linear-gradient(${item.angle}deg, oklch(0.73 0.12 192 / 0.3), oklch(0.43 0.09 193 / 0.5))`,
                  }}
                >
                  <Film size={32} className="text-brand-teal/60" />
                  <p className="text-xs font-semibold text-brand-teal-dark mt-2">
                    BTS Photo {item.idx}
                  </p>
                  <p className="text-xs text-foreground/40">On Set</p>
                </div>
                <div className="absolute inset-0 bg-brand-teal/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CreativeWorkSection() {
  const ref = useFadeIn();
  return (
    <section id="creative" className="py-20 bg-brand-teal-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-brand-teal uppercase tracking-widest">
              Reels
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mt-2">
              Creative Work
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Direction Reel */}
            <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:shadow-teal-lg transition-all">
              <div className="relative aspect-video bg-gradient-to-br from-brand-teal/25 to-brand-teal-dark/35 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-teal group-hover:scale-110 transition-transform">
                  <Video size={26} className="text-brand-teal" />
                </div>
                <div className="absolute top-3 left-3 bg-brand-teal text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  DIRECTION
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-foreground">
                  Direction Reel
                </h3>
                <p className="text-sm text-foreground/60 mt-1">
                  Curated projects showcasing visual storytelling, direction,
                  and creative vision across TVCs, corporate films, and digital
                  content.
                </p>
              </div>
            </div>

            {/* Acting Reel */}
            <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:shadow-teal-lg transition-all">
              <div className="relative aspect-video bg-gradient-to-br from-brand-teal/20 to-brand-teal-dark/30 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-teal group-hover:scale-110 transition-transform">
                  <Play
                    size={26}
                    className="text-brand-teal ml-1"
                    fill="currentColor"
                  />
                </div>
                <div className="absolute top-3 left-3 bg-brand-teal text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  ACTING
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-foreground">
                  Acting Reel
                </h3>
                <p className="text-sm text-foreground/60 mt-1">
                  A curated showreel of my best acting performances across TVCs,
                  corporate films, and short films. Demonstrating range,
                  emotion, and versatility.
                </p>
              </div>
            </div>

            {/* Voice Reel */}
            <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:shadow-teal-lg transition-all">
              <div className="relative aspect-video bg-gradient-to-br from-brand-teal/15 to-brand-teal-dark/25 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-teal group-hover:scale-110 transition-transform">
                  <Mic size={26} className="text-brand-teal" />
                </div>
                <div className="absolute top-3 left-3 bg-brand-teal-dark text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  VOICE
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-foreground">
                  Voice Reel
                </h3>
                <p className="text-sm text-foreground/60 mt-1">
                  Samples of my voice artistry in Tamil and English — spanning
                  commercial voice-overs, character narration, and documentary
                  commentary.
                </p>
              </div>
            </div>

            {/* Script Writing */}
            <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:shadow-teal-lg transition-all">
              <div className="relative aspect-video bg-gradient-to-br from-brand-teal/10 to-brand-teal-dark/20 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-teal group-hover:scale-110 transition-transform">
                  <FileText size={26} className="text-brand-teal" />
                </div>
                <div className="absolute top-3 left-3 bg-brand-teal-dark text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  SCRIPT
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-foreground">
                  Script Writing
                </h3>
                <p className="text-sm text-foreground/60 mt-1">
                  Commercial scripts for brand campaigns — crafting engaging
                  narratives with clear call-to-action and brand-aligned
                  messaging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const ref = useFadeIn();
  const submitMutation = useSubmitContact();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    serviceType: "",
    message: "",
  });
  const [success, setSuccess] = useState(false);

  const serviceMap: Record<string, ServiceType> = {
    generalInquiry: ServiceType.generalInquiry,
    supportRequest: ServiceType.supportRequest,
    feedback: ServiceType.feedback,
    other: ServiceType.other,
  };

  function handleChange(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.serviceType) {
      toast.error("Please select a service type.");
      return;
    }
    try {
      await submitMutation.mutateAsync({
        first: form.firstName,
        last: form.lastName,
        email: form.email,
        serviceType: serviceMap[form.serviceType] ?? ServiceType.generalInquiry,
        message: form.message,
      });
      setSuccess(true);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        serviceType: "",
        message: "",
      });
      toast.success("Message sent! I'll get back to you soon.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-brand-teal uppercase tracking-widest">
              Get in Touch
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mt-2">
              Contact Me
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: Contact Info */}
            <div className="space-y-6">
              <p className="text-foreground/60 leading-relaxed">
                Ready to create something remarkable together? Whether it's a
                commercial production, acting collaboration, or voice-over
                project — let's connect.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal-light text-brand-teal flex items-center justify-center flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50">Email</p>
                    <p className="text-sm font-medium">
                      srikarthik438@gmail.com
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal-light text-brand-teal flex items-center justify-center flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50">Phone</p>
                    <p className="text-sm font-medium">+91 95977 99803</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal-light text-brand-teal flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50">Location</p>
                    <p className="text-sm font-medium">
                      Chennai, Tamil Nadu, India
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <Button
                asChild
                className="rounded-full bg-brand-whatsapp text-white hover:opacity-90 gap-2 px-6 w-full sm:w-auto"
                data-ocid="contact.whatsapp.button"
              >
                <a
                  href="https://wa.me/919597799803"
                  target="_blank"
                  rel="noreferrer"
                >
                  <SiWhatsapp size={18} />
                  Chat on WhatsApp
                </a>
              </Button>

              {/* Social links */}
              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  data-ocid="contact.instagram.link"
                  className="p-2.5 rounded-full bg-brand-teal-light text-brand-teal hover:bg-brand-teal hover:text-white transition-all"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  data-ocid="contact.linkedin.link"
                  className="p-2.5 rounded-full bg-brand-teal-light text-brand-teal hover:bg-brand-teal hover:text-white transition-all"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="glass-card rounded-2xl p-8">
              {success ? (
                <div
                  data-ocid="contact.success_state"
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-teal-light text-brand-teal flex items-center justify-center mx-auto mb-4">
                    <Star size={28} fill="currentColor" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    Message Sent!
                  </h3>
                  <p className="text-foreground/60 mt-2">
                    Thank you for reaching out. I'll get back to you shortly.
                  </p>
                  <Button
                    className="mt-6 rounded-full bg-brand-teal text-white"
                    onClick={() => setSuccess(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="contact.modal"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="firstName" className="text-sm">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        data-ocid="contact.input"
                        placeholder="Karthik"
                        value={form.firstName}
                        onChange={(e) =>
                          handleChange("firstName", e.target.value)
                        }
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="lastName" className="text-sm">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        value={form.lastName}
                        onChange={(e) =>
                          handleChange("lastName", e.target.value)
                        }
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-sm">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">Service Type</Label>
                    <Select
                      value={form.serviceType}
                      onValueChange={(val) => handleChange("serviceType", val)}
                    >
                      <SelectTrigger data-ocid="contact.select">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="generalInquiry">
                          General Inquiry
                        </SelectItem>
                        <SelectItem value="supportRequest">
                          Production Management
                        </SelectItem>
                        <SelectItem value="feedback">
                          Acting / Voice Over
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message" className="text-sm">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      data-ocid="contact.textarea"
                      placeholder="Tell me about your project..."
                      rows={4}
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    className="rounded-full bg-brand-teal text-white hover:bg-brand-teal-dark w-full font-semibold"
                    disabled={submitMutation.isPending}
                  >
                    {submitMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-teal-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 items-start">
          {/* Logo + tagline */}
          <div>
            <p className="font-display font-bold text-2xl text-white tracking-wide">
              KARTHIK
            </p>
            <p className="text-white/60 text-sm mt-1">
              Production Manager | Actor | Voice Artist
            </p>
            <p className="text-white/40 text-xs mt-4">
              Chennai, Tamil Nadu, India
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/60 hover:text-white text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://wa.me/919597799803"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <SiWhatsapp size={18} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            &copy; {year} Karthik. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-white/60"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <ServicesSection />
        <CastingSection />
        <BTSSection />
        <CreativeWorkSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PortfolioPage />
      <Toaster richColors />
    </QueryClientProvider>
  );
}
