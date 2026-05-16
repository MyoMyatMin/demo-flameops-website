import Image from "next/image";

const services = [
  {
    name: "DevOps as a Service",
    description:
      "CI/CD pipelines, release automation, observability, and incident-ready infrastructure practices for modern teams.",
    points: ["GitOps delivery", "Cloud automation", "Monitoring setup"],
  },
  {
    name: "Platform Engineering as a Service",
    description:
      "Internal developer platforms that standardize environments, reduce toil, and make secure delivery repeatable.",
    points: ["Golden paths", "Kubernetes platforms", "Self-service workflows"],
  },
  {
    name: "Local LLM GPU Lab",
    description:
      "Hands-on setup for private AI workloads on GPU machines, including NVIDIA DGX-style lab environments.",
    points: ["Model serving", "GPU scheduling", "Private inference"],
  },
];

const contactCards = [
  ["Email", "hello@flameops.lab"],
  ["Phone", "+1 (555) 014-OPS"],
  ["Lab", "Rack 7, Demo Campus"],
];

function HeroGraphic() {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 620 520"
      role="img"
      aria-label="FlameOps infrastructure and GPU cluster illustration"
    >
      <defs>
        <linearGradient id="flame" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#fb6b21" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
        <linearGradient id="panel" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#1f2937" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="620" height="520" rx="44" fill="#09090b" />
      <circle cx="510" cy="82" r="164" fill="#fb6b21" opacity="0.12" />
      <circle cx="122" cy="430" r="190" fill="#e11d48" opacity="0.11" />

      <g stroke="#3f3f46" strokeWidth="1">
        <path d="M96 372 H526" />
        <path d="M140 116 V440" />
        <path d="M276 84 V444" />
        <path d="M412 106 V430" />
      </g>

      <g filter="url(#glow)">
        <path
          d="M336 86c44 30 70 70 63 119-7 48-46 78-86 101-29 17-50 37-53 75-44-30-64-72-51-115 10-34 37-53 66-72 42-28 67-60 61-108Z"
          fill="url(#flame)"
        />
        <path
          d="M424 178c41 31 64 68 58 113-8 62-58 102-115 116 6-35 29-55 60-75 40-26 47-67 23-110-8-15-18-29-26-44Z"
          fill="url(#flame)"
          opacity="0.9"
        />
      </g>

      <g>
        <rect x="78" y="328" width="156" height="96" rx="22" fill="url(#panel)" stroke="#fb923c" strokeOpacity="0.55" />
        <rect x="258" y="348" width="124" height="76" rx="20" fill="url(#panel)" stroke="#f43f5e" strokeOpacity="0.52" />
        <rect x="406" y="300" width="138" height="124" rx="24" fill="url(#panel)" stroke="#fbbf24" strokeOpacity="0.52" />

        <path d="M136 374h42M136 394h72" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" />
        <path d="M302 382h36M302 402h52" stroke="#fb7185" strokeWidth="8" strokeLinecap="round" />
        <path d="M450 344h52M450 368h30M450 392h64" stroke="#fb923c" strokeWidth="8" strokeLinecap="round" />
      </g>

      <g fill="#fef3c7">
        <circle cx="156" cy="266" r="7" />
        <circle cx="320" cy="300" r="7" />
        <circle cx="474" cy="238" r="7" />
      </g>
      <path d="M156 266 C220 226 264 338 320 300 S408 228 474 238" fill="none" stroke="#f97316" strokeWidth="4" strokeDasharray="10 12" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07080b] text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07080b]/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a
            href="#home"
            className="group flex items-center gap-2 rounded-2xl border border-white/10 bg-black/70 px-5 py-3 shadow-lg shadow-black/30"
            aria-label="FlameOps home"
          >
            <span className="h-3 w-3 rounded-full bg-gradient-to-br from-amber-300 via-orange-500 to-rose-600 shadow-[0_0_18px_#fb923c]" />
            <span className="text-xl font-black tracking-tight text-white transition group-hover:text-orange-200">
              FlameOps
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-zinc-300 md:flex">
            <a className="transition hover:text-orange-300" href="#services">Services</a>
            <a className="transition hover:text-orange-300" href="#contact">Contact</a>
            <a className="transition hover:text-orange-300" href="#footer">Lab</a>
          </div>
        </nav>
      </header>

      <section id="home" className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-28">
        <div className="absolute left-1/2 top-0 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="relative z-10 flex flex-col justify-center">
          <div className="mb-7 inline-flex w-fit items-center gap-2 rounded-full border border-orange-300/25 bg-orange-300/10 px-4 py-2 text-sm font-semibold text-orange-100">
            <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_20px_#fb923c]" />
            Cloud platforms, GPU labs, and delivery systems
          </div>
          <Image
            src="/logo.png"
            alt="FlameOps logo"
            width={420}
            height={280}
            priority
            className="mb-8 h-48 w-80 rounded-3xl border border-white/10 bg-black/70 object-contain p-4 shadow-2xl shadow-black/40 sm:w-96"
          />
          <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
            Ignite your DevOps platform with private AI-ready infrastructure.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            FlameOps is an educational lab brand for learning production-grade DevOps, platform engineering, and local LLM operations on GPU machines.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#services"
              className="rounded-full bg-white px-7 py-4 text-center text-sm font-black text-zinc-950 transition hover:bg-orange-100"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-7 py-4 text-center text-sm font-black text-white transition hover:border-orange-300/60 hover:bg-white/10"
            >
              Contact the Lab
            </a>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-3 text-center sm:text-left">
            {["CI/CD", "Kubernetes", "NVIDIA GPU"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-200">Lab</p>
                <p className="mt-1 font-bold text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-center">
          <div className="absolute inset-8 rounded-[3rem] bg-gradient-to-br from-amber-300/20 via-orange-500/20 to-rose-600/20 blur-2xl" />
          <div className="relative w-full max-w-xl rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-black/60 backdrop-blur">
            <HeroGraphic />
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-300">Available Services</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl">
              Practical labs for teams learning modern infrastructure.
            </h2>
          </div>
          <p className="max-w-md text-zinc-300">
            Each service is structured as a guided engagement with demo-ready outcomes, mock operations data, and repeatable patterns.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.name}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-orange-300/45"
            >
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-orange-500/15 blur-2xl transition group-hover:bg-orange-400/25" />
              <div className="relative">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-orange-500 to-rose-600 text-lg font-black text-zinc-950">
                  0{index + 1}
                </div>
                <h3 className="text-2xl font-black tracking-tight text-white">{service.name}</h3>
                <p className="mt-4 min-h-24 text-base leading-7 text-zinc-300">{service.description}</p>
                <div className="mt-8 space-y-3">
                  {service.points.map((point) => (
                    <div key={point} className="flex items-center gap-3 text-sm font-semibold text-zinc-200">
                      <span className="h-2 w-2 rounded-full bg-orange-400" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.04] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-gradient-to-br from-amber-300 via-orange-500 to-rose-600 p-8 text-zinc-950 sm:p-10 lg:p-12">
            <p className="text-sm font-black uppercase tracking-[0.25em]">Contact Us</p>
            <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">Book a mock discovery session.</h2>
            <p className="mt-6 text-lg font-semibold leading-8 text-zinc-900/80">
              This educational lab uses sample contact data. Use this section to demonstrate lead capture, service routing, or CRM integration.
            </p>
          </div>
          <div className="p-8 sm:p-10 lg:p-12">
            <div className="grid gap-4 sm:grid-cols-3">
              {contactCards.map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">{label}</p>
                  <p className="mt-3 text-sm font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
            <form className="mt-8 grid gap-4" aria-label="Mock contact form">
              <div className="grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-zinc-500 focus:border-orange-300" placeholder="Name" />
                <input className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-zinc-500 focus:border-orange-300" placeholder="Email" type="email" />
              </div>
              <select className="rounded-2xl border border-white/10 bg-[#111114] px-5 py-4 text-white outline-none transition focus:border-orange-300" defaultValue="">
                <option value="" disabled>Choose a service</option>
                <option>DevOps as a Service</option>
                <option>Platform Engineering as a Service</option>
                <option>Local LLM GPU Lab</option>
              </select>
              <textarea className="min-h-32 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-zinc-500 focus:border-orange-300" placeholder="Tell us what you want to learn or simulate." />
              <button className="w-fit rounded-full bg-white px-7 py-4 text-sm font-black text-zinc-950 transition hover:bg-orange-100" type="button">
                Send Mock Request
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer id="footer" className="border-t border-white/10 px-6 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-gradient-to-br from-amber-300 via-orange-500 to-rose-600" />
            <span className="font-bold text-white">FlameOps</span>
            <span>Educational Lab</span>
          </div>
          <p>(c) 2026 FlameOps Lab. Mock content for training and demos.</p>
          <div className="flex gap-5">
            <a className="hover:text-orange-300" href="#home">Home</a>
            <a className="hover:text-orange-300" href="#services">Services</a>
            <a className="hover:text-orange-300" href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
