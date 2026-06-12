import { createFileRoute } from "@tanstack/react-router";
import thumb1 from "@/assets/thumb-1.jpg";
import thumb2 from "@/assets/thumb-2.jpg";
import thumb3 from "@/assets/thumb-3.jpg";
import thumb4 from "@/assets/thumb-4.jpg";
import thumb5 from "@/assets/thumb-5.jpg";
import thumb6 from "@/assets/thumb-6.jpg";
import portrait from "@/assets/nagesh-portrait.jpg.asset.json";
import logo from "@/assets/namcraft-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
      meta: [
      { title: "Nagesh Jumanal — Graphic & Thumbnail Designer" },
      { name: "description", content: "Portfolio of Nagesh Jumanal: graphic designer, YouTube thumbnail expert, and Canva specialist creating scroll-stopping visuals." },
      { property: "og:title", content: "Nagesh Jumanal — Graphic & Thumbnail Designer" },
      { property: "og:description", content: "Scroll-stopping thumbnails, brand graphics & Canva designs by Nagesh Jumanal." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anton&family=Space+Grotesk:wght@400;500;700&display=swap" },
    ],
  }),
  component: Index,
});

const thumbnails = [
  { src: thumb1, title: "Viral Reaction", tag: "Entertainment" },
  { src: thumb2, title: "Neon Gaming", tag: "Gaming" },
  { src: thumb3, title: "Tech Review", tag: "Tech" },
  { src: thumb4, title: "Sunset Vlog", tag: "Lifestyle" },
  { src: thumb5, title: "Finance Hook", tag: "Finance" },
  { src: thumb6, title: "Beast Mode", tag: "Fitness" },
];

const services = [
  { n: "01", t: "YouTube Thumbnails", d: "Click-magnet designs engineered for CTR. Bold type, sharp focal points, scroll-stopping color." },
  { n: "02", t: "Graphic Design", d: "Posters, social posts, brand assets — clean composition with serious visual punch." },
  { n: "03", t: "Canva Expert", d: "Custom templates and full Canva systems your team can edit forever without breaking the brand." },
  { n: "04", t: "Content Writing", d: "Sharp, on-brand copy for blogs, captions, and websites that hooks readers and ranks." },
  { n: "05", t: "Script Writing", d: "Punchy scripts for YouTube, Reels & Shorts — built around hooks, pacing, and payoff." },
];

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/60 border-b border-border">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img src={logo.url} alt="NAMCRAFT logo" width={40} height={40} className="w-10 h-10 rounded-md object-cover" />
            <span className="font-display text-2xl tracking-tight leading-none">
              NAMCRAFT<span className="text-accent">.</span>
              <span className="block text-[10px] tracking-[0.3em] text-muted-foreground font-sans">GRAPHIC STUDIO</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-primary transition">About</a>
            <a href="#work" className="hover:text-primary transition">Work</a>
            <a href="#services" className="hover:text-primary transition">Services</a>
            <a href="#research" className="hover:text-primary transition">Research</a>
            <a href="#contact" className="hover:text-primary transition">Contact</a>
          </div>
          <a href="#contact" className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:shadow-glow transition">
            Hire Me
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="relative pt-32 pb-24 px-6 overflow-hidden bg-radial-glow grain">
        <div className="max-w-7xl mx-auto relative">
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="px-3 py-1 rounded-full border border-primary/40 text-primary text-xs font-bold tracking-widest uppercase">
              ● Available for work
            </span>
            <span className="text-muted-foreground text-sm">Bengaluru, India</span>
          </div>

          <h1 className="font-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.85] uppercase">
            Thumbnails<br />
            that <span className="text-gradient">stop</span><br />
            the <span className="text-stroke">scroll.</span>
          </h1>

          <div className="mt-10 grid md:grid-cols-2 gap-8 items-end">
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              I'm <span className="text-foreground font-bold">Nagesh Jumanal</span> — a graphic & thumbnail designer obsessed with click-worthy visuals. Canva pro, color nerd, and creator of designs that earn the click.
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a href="#work" className="px-6 py-3 rounded-full bg-foreground text-background font-bold hover:scale-105 transition">
                See the Work →
              </a>
              <a href="#contact" className="px-6 py-3 rounded-full border border-border font-bold hover:border-primary hover:text-primary transition">
                Let's Talk
              </a>
            </div>
          </div>
        </div>

        {/* floating portrait */}
        <div className="absolute -right-10 top-16 hidden lg:block float-slow">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary via-accent to-primary blur-2xl opacity-60 rounded-3xl" />
            <img src={portrait.url} alt="Nagesh Jumanal portrait" width={360} height={540} className="relative w-[22rem] h-auto rounded-3xl shadow-magenta rotate-3 border-4 border-primary object-cover" />
            <span className="absolute -bottom-4 -left-4 px-4 py-2 rounded-full bg-accent text-accent-foreground font-display text-sm tracking-wider rotate-[-6deg] shadow-lg">
              THAT'S ME 👋
            </span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-border bg-primary text-primary-foreground py-5 overflow-hidden">
        <div className="flex marquee whitespace-nowrap font-display text-4xl uppercase">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-4">
              {["Thumbnails", "★", "Graphic Design", "★", "Canva Expert", "★", "Branding", "★", "Posters", "★", "Social Media", "★"].map((t, j) => (
                <span key={j} className="px-4">{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="px-6 py-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary via-accent to-primary blur-3xl opacity-40 rounded-3xl" />
              <img
                src={portrait.url}
                alt="Nagesh Jumanal — graphic & thumbnail designer"
                width={720}
                height={960}
                className="relative w-full rounded-3xl border-4 border-primary object-cover shadow-magenta -rotate-2"
              />
              <span className="absolute -bottom-5 -right-5 px-5 py-3 rounded-full bg-accent text-accent-foreground font-display text-base tracking-wider rotate-6 shadow-lg">
                NAMCRAFT FOUNDER
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">About Me</p>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.9] mb-6">
              I'm <span className="text-gradient">Nagesh</span><br />
              <span className="text-stroke">Jumanal.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-5">
              Founder of <span className="text-foreground font-bold">NAMCRAFT Graphic Studio</span> — a one-man creative shop obsessed with thumbnails that earn the click, graphics that hold attention, and copy that converts.
            </p>
            <p className="text-muted-foreground mb-8">
              I've spent years inside Canva, Photoshop, and Illustrator turning rough briefs into scroll-stopping visuals for creators, startups, and small brands. Beyond design, I write scripts and content that match the visuals — so the whole package lands. I also publish AI research (IJERT), which keeps me close to the tools shaping our craft.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {["Canva Pro", "Photoshop", "Illustrator", "AI Tools"].map((s) => (
                <div key={s} className="px-4 py-3 rounded-xl bg-card border border-border text-center text-sm font-bold uppercase tracking-wider">
                  {s}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="#work" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:shadow-glow transition">
                See My Work
              </a>
              <a href="#contact" className="px-6 py-3 rounded-full border border-border font-bold hover:border-accent hover:text-accent transition">
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </section>



      {/* WORK */}
      <section id="work" className="px-6 py-24 max-w-7xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="text-accent font-bold text-sm tracking-widest uppercase mb-2">Selected Work</p>
            <h2 className="font-display text-5xl md:text-7xl uppercase">
              Thumbnails<br />
              <span className="text-stroke">portfolio</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            A handful of recent thumbnails across niches — gaming, vlogs, finance, fitness, and tech.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {thumbnails.map((t, i) => (
            <article key={i} className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary transition">
              <div className="aspect-video overflow-hidden">
                <img
                  src={t.src}
                  alt={t.title}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>
              <div className="p-5 flex items-center justify-between">
                <h3 className="font-display text-2xl uppercase">{t.title}</h3>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">{t.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-2">What I Do</p>
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-16">
            Services <span className="text-gradient">menu</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.n} className="group relative p-8 rounded-2xl bg-background border border-border hover:border-accent hover:-translate-y-2 transition">
                <div className="flex items-baseline justify-between mb-6">
                  <span className="font-display text-6xl text-muted-foreground/40 group-hover:text-accent transition">{s.n}</span>
                  <span className="w-3 h-3 rounded-full bg-primary group-hover:shadow-glow" />
                </div>
                <h3 className="font-display text-3xl uppercase mb-3">{s.t}</h3>
                <p className="text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="px-6 py-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-accent font-bold text-sm tracking-widest uppercase mb-2">Research & Publications</p>
            <h2 className="font-display text-5xl md:text-6xl uppercase">
              Also a <span className="text-gradient">researcher.</span>
            </h2>
          </div>
          <div className="lg:col-span-8">
            <article className="p-8 md:p-10 rounded-2xl bg-gradient-hero text-primary-foreground shadow-magenta">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 rounded-full bg-background text-foreground text-xs font-bold uppercase">Published</span>
                <span className="px-3 py-1 rounded-full bg-background/20 text-xs font-bold uppercase">Peer-Reviewed</span>
                <span className="px-3 py-1 rounded-full bg-background/20 text-xs font-bold uppercase">AI / ML</span>
              </div>
              <h3 className="font-display text-4xl md:text-5xl uppercase mb-3">
                AI Image Search Engine & AI Image Generator
              </h3>
              <p className="italic mb-6 opacity-90">
                IJERT — International Journal of Engineering Research & Technology
              </p>
              <ul className="space-y-3 text-base md:text-lg">
                <li className="flex gap-3">
                  <span className="font-bold">→</span>
                  Designed and implemented an AI-powered image retrieval system using feature-extraction models — semantic image search beyond keyword matching.
                </li>
                <li className="flex gap-3">
                  <span className="font-bold">→</span>
                  Built a parallel AI image generation module, demonstrating proficiency in applied machine learning and generative AI.
                </li>
                <li className="flex gap-3">
                  <span className="font-bold">→</span>
                  Accepted and published in a peer-reviewed international journal — validating technical depth and originality.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 py-16 border-y border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { n: "200+", l: "Thumbnails Designed" },
            { n: "50+", l: "Happy Creators" },
            { n: "1", l: "Published Paper" },
            { n: "∞", l: "Canva Hours" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-5xl md:text-7xl text-gradient">{s.n}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 py-24 relative overflow-hidden bg-radial-glow grain">
        <div className="max-w-5xl mx-auto text-center relative">
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">Get In Touch</p>
          <h2 className="font-display text-6xl md:text-9xl uppercase leading-[0.85]">
            Let's make<br />
            <span className="text-gradient">something</span><br />
            <span className="text-stroke">loud.</span>
          </h2>

          <div className="mt-12 flex flex-col md:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:namcraft11@gmail.com"
              className="group px-8 py-5 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:shadow-glow transition flex items-center gap-3"
            >
              ✉ namcraft11@gmail.com
            </a>
            <a
              href="tel:+916362776771"
              className="group px-8 py-5 rounded-full border-2 border-border font-bold text-lg hover:border-accent hover:text-accent transition flex items-center gap-3"
            >
              ☎ +91 63627 76771
            </a>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = e.currentTarget as HTMLFormElement;
              const name = (f.elements.namedItem("name") as HTMLInputElement).value.trim();
              const email = (f.elements.namedItem("email") as HTMLInputElement).value.trim();
              const subject = (f.elements.namedItem("subject") as HTMLInputElement).value.trim() || "New inquiry from portfolio";
              const message = (f.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
              const body = `Name: ${name}%0AEmail: ${email}%0A%0A${encodeURIComponent(message)}`;
              window.location.href = `mailto:namcraft11@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
            }}
            className="mt-12 max-w-2xl mx-auto text-left grid gap-4 p-8 rounded-3xl border border-border bg-card/40 backdrop-blur"
          >
            <h3 className="font-display text-2xl uppercase text-center">Send a message</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <input name="name" required maxLength={100} placeholder="Your name" className="px-4 py-3 rounded-xl bg-background border border-border focus:border-primary outline-none transition" />
              <input name="email" type="email" required maxLength={255} placeholder="Your email" className="px-4 py-3 rounded-xl bg-background border border-border focus:border-primary outline-none transition" />
            </div>
            <input name="subject" maxLength={150} placeholder="Subject" className="px-4 py-3 rounded-xl bg-background border border-border focus:border-primary outline-none transition" />
            <textarea name="message" required maxLength={2000} rows={5} placeholder="Tell me about your project..." className="px-4 py-3 rounded-xl bg-background border border-border focus:border-primary outline-none transition resize-none" />
            <button type="submit" className="px-8 py-4 rounded-full bg-accent text-accent-foreground font-bold text-lg hover:shadow-glow transition">
              Send Message →
            </button>
            <p className="text-xs text-muted-foreground text-center">Opens your email app and sends to namcraft11@gmail.com</p>
          </form>

          <p className="mt-10 text-muted-foreground">
            Open to freelance thumbnails, brand graphics, and Canva template work worldwide.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="NAMCRAFT" width={36} height={36} className="w-9 h-9 rounded-md" />
            <div className="font-display text-xl leading-none">NAMCRAFT<span className="text-accent">.</span>
              <span className="block text-[10px] tracking-[0.3em] text-muted-foreground font-sans">BY NAGESH JUMANAL</span>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">© {new Date().getFullYear()} NAMCRAFT Graphic Studio — Designed with obsession.</div>
        </div>
      </footer>
    </div>
  );
}
