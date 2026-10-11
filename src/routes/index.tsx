import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Menu, X, Instagram, Facebook, Music2 } from "lucide-react";
import { WishlistProvider, useWishlist } from "@/context/WishlistContext";
import { products, categories, formatPrice, type Product } from "@/data/products";
import { SafeImage } from "@/components/sehsha/SafeImage";
import { FadeUp } from "@/components/sehsha/FadeUp";
import heroAbaya from "@/assets/hero-abaya.jpg";
import heroDress from "@/assets/hero-dress.jpg";
import storyImg from "@/assets/story.jpg";
import laylaImg from "@/assets/p-layla.jpg";
import saharImg from "@/assets/p-sahar.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SEHSHA — Grace in Every Thread" },
      { name: "description", content: "Thoughtfully designed modest wear: abayas, dresses, co-ord sets and accessories." },
      { property: "og:title", content: "SEHSHA — Grace in Every Thread" },
      { property: "og:description", content: "Thoughtfully designed modest wear for the modern woman." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <WishlistProvider>
      <Page />
    </WishlistProvider>
  ),
});

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function useEscape(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [open, close]);
}

function Page() {
  const [quick, setQuick] = useState<Product | null>(null);
  const [drawer, setDrawer] = useState(false);
  const { toast } = useWishlist();
  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-body text-foreground">
      <Navbar onHeart={() => setDrawer(true)} />
      <Hero />
      <Shop onOpen={setQuick} />
      <StyleGuide />
      <Story />
      <Footer />
      {quick && <QuickView product={quick} onClose={() => setQuick(null)} />}
      <Drawer open={drawer} onClose={() => setDrawer(false)} />
      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-espresso px-6 py-3 text-sm text-ivory shadow-soft">
          {toast}
        </div>
      )}
    </div>
  );
}

function Navbar({ onHeart }: { onHeart: () => void }) {
  const { ids } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    h(); window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links: [string, string][] = [["Shop", "shop"], ["Style Guide", "style"], ["Our Story", "story"]];
  const go = (id: string) => { setMenu(false); scrollTo(id); };
  const heart = (
    <button onClick={onHeart} aria-label="Open wishlist" className="relative p-2">
      <Heart className="h-5 w-5" />
      {ids.length > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-gold text-[10px] font-medium text-ivory">{ids.length}</span>
      )}
    </button>
  );
  return (
    <header className={`sticky top-0 z-40 bg-card transition-shadow ${scrolled ? "shadow-soft" : ""}`}>
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center px-5 md:grid-cols-3 md:px-10">
        <nav className="hidden gap-8 text-sm md:flex">
          {links.map(([l, id]) => <button key={id} onClick={() => go(id)} className="hover:text-gold">{l}</button>)}
        </nav>
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="font-display text-2xl tracking-[0.4em] md:text-center md:text-3xl">SEHSHA</a>
        <div className="flex items-center justify-end gap-1">
          {heart}
          <button className="p-2 md:hidden" aria-label="Menu" onClick={() => setMenu(!menu)}>
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menu && (
        <nav className="flex flex-col border-t border-border bg-card px-5 py-3 md:hidden">
          {links.map(([l, id]) => <button key={id} onClick={() => go(id)} className="py-3 text-left">{l}</button>)}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-5 py-8 md:grid-cols-[3fr_2fr] md:px-10 md:py-12">
      <FadeUp className="relative overflow-hidden rounded-2xl">
        <SafeImage src={heroAbaya} label="Woman in beige abaya" alt="Woman wearing an elegant beige abaya and hijab" width={1024} height={1280} className="aspect-[4/5] w-full md:aspect-auto md:h-[640px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/10 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-ivory md:p-10">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-light">New Collection · Autumn 2026</span>
          <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl">Grace in Every Thread</h1>
          <p className="mt-3 max-w-md text-sm text-ivory/85 md:text-base">Thoughtfully designed modest wear for the modern woman.</p>
          <button onClick={() => scrollTo("shop")} className="mt-6 rounded-full bg-ivory px-7 py-3 text-sm text-espresso transition hover:bg-sand">Explore Collection</button>
        </div>
      </FadeUp>
      <FadeUp delay={150} className="relative overflow-hidden rounded-2xl">
        <SafeImage src={heroDress} label="Pastel maxi dress" alt="Model in a flowing pastel blush maxi dress" width={768} height={1280} className="aspect-[3/4] w-full md:aspect-auto md:h-[640px]" />
        <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-ivory/90 p-5 backdrop-blur">
          <p className="font-display text-2xl">Festive Edit</p>
          <p className="text-sm text-muted-foreground">Up to 30% Off</p>
        </div>
      </FadeUp>
    </section>
  );
}

function Shop({ onOpen }: { onOpen: (p: Product) => void }) {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const list = cat === "All" ? products : products.filter((p) => p.category === cat);
  return (
    <section id="shop" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-16 md:px-10 md:py-24">
      <FadeUp className="text-center">
        <h2 className="font-display text-4xl md:text-5xl">The Collection</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`rounded-full border px-5 py-2 text-sm transition ${cat === c ? "border-espresso bg-espresso text-ivory" : "border-taupe hover:bg-sand"}`}>{c}</button>
          ))}
        </div>
      </FadeUp>
      <div className="mt-10 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {list.map((p, i) => <FadeUp key={p.id} delay={i * 60}><Card p={p} onOpen={() => onOpen(p)} /></FadeUp>)}
      </div>
    </section>
  );
}

function Card({ p, onOpen }: { p: Product; onOpen: () => void }) {
  const { has, toggle } = useWishlist();
  const saved = has(p.id);
  return (
    <div onClick={onOpen} className="group cursor-pointer overflow-hidden rounded-2xl bg-card shadow-soft">
      <div className="relative overflow-hidden">
        <SafeImage src={p.image} label={p.name} alt={p.name} loading="lazy" width={768} height={1024} className="aspect-[3/4] w-full transition-transform duration-700 group-hover:scale-105" />
        {p.badge && <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] text-ivory ${p.badge === "New" ? "bg-gold" : "bg-rose"}`}>{p.badge}</span>}
        <button aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          onClick={(e) => { e.stopPropagation(); toggle(p.id); }}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/90">
          <Heart className={`h-4 w-4 ${saved ? "fill-espresso" : ""}`} />
        </button>
      </div>
      <div className="p-3 md:p-4">
        <h3 className="font-display text-lg leading-tight md:text-xl">{p.name}</h3>
        <div className="mt-1 flex flex-wrap items-baseline gap-2 text-sm">
          <span>{formatPrice(p.price)}</span>
          {p.oldPrice && <span className="text-xs text-muted-foreground line-through">{formatPrice(p.oldPrice)}</span>}
        </div>
        <div className="mt-2 flex gap-1.5">
          {p.colors.map((c) => <span key={c.name} title={c.name} className="h-3.5 w-3.5 rounded-full border border-taupe" style={{ backgroundColor: c.hex }} />)}
        </div>
      </div>
    </div>
  );
}

function QuickView({ product: p, onClose }: { product: Product; onClose: () => void }) {
  const { has, toggle, showToast } = useWishlist();
  const [size, setSize] = useState("M");
  const [color, setColor] = useState(p.colors[0]?.name ?? "");
  useEscape(true, onClose);
  const saved = has(p.id);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/50 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={p.name}
        className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-card md:grid-cols-2">
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-ivory/90"><X className="h-4 w-4" /></button>
        <SafeImage src={p.image} label={p.name} alt={p.name} className="aspect-[3/4] w-full" />
        <div className="p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">{p.category}</p>
          <h3 className="mt-2 font-display text-3xl">{p.name}</h3>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-lg">{formatPrice(p.price)}</span>
            {p.oldPrice && <span className="text-sm text-muted-foreground line-through">{formatPrice(p.oldPrice)}</span>}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{p.description}</p>
          <p className="mt-2 text-sm">Fabric: Premium Nida</p>
          <p className="mt-6 text-xs uppercase tracking-widest">Size</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["XS", "S", "M", "L", "XL"].map((s) => (
              <button key={s} onClick={() => setSize(s)} className={`h-10 w-10 rounded-full border text-sm ${size === s ? "border-espresso bg-espresso text-ivory" : "border-taupe"}`}>{s}</button>
            ))}
          </div>
          <p className="mt-5 text-xs uppercase tracking-widest">Colour: {color}</p>
          <div className="mt-2 flex gap-2">
            {p.colors.map((c) => (
              <button key={c.name} aria-label={c.name} onClick={() => setColor(c.name)}
                className={`h-7 w-7 rounded-full border-2 ${color === c.name ? "border-espresso" : "border-transparent"}`}>
                <span className="block h-full w-full rounded-full border border-taupe" style={{ backgroundColor: c.hex }} />
              </button>
            ))}
          </div>
          <button onClick={() => showToast(toggle(p.id) ? "Added to your wishlist ♡" : "Removed from wishlist")}
            className="mt-8 w-full rounded-full bg-espresso py-3 text-sm text-ivory hover:opacity-90">
            {saved ? "Remove from Wishlist" : "Add to Wishlist"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { ids, remove } = useWishlist();
  useEscape(open, onClose);
  const items = products.filter((p) => ids.includes(p.id));
  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-espresso/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
      <aside className={`absolute right-0 top-0 flex h-full w-full flex-col bg-card transition-transform duration-300 sm:w-[380px] ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-border p-5">
          <h3 className="font-display text-2xl">Wishlist ({ids.length})</h3>
          <button onClick={onClose} aria-label="Close wishlist"><X className="h-5 w-5" /></button>
        </div>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 p-6 text-center">
            <Heart className="h-8 w-8 text-taupe" />
            <p className="font-display text-2xl">Your wishlist is empty</p>
            <button onClick={() => { onClose(); setTimeout(() => scrollTo("shop"), 50); }} className="rounded-full bg-espresso px-7 py-3 text-sm text-ivory">Start Exploring</button>
          </div>
        ) : (
          <ul className="flex-1 space-y-4 overflow-y-auto p-5">
            {items.map((p) => (
              <li key={p.id} className="flex items-center gap-4">
                <SafeImage src={p.image} label={p.name} alt={p.name} className="aspect-[3/4] w-20 shrink-0 rounded-xl text-xs" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-lg">{p.name}</p>
                  <p className="text-sm">{formatPrice(p.price)}</p>
                </div>
                <button onClick={() => remove(p.id)} aria-label={`Remove ${p.name}`} className="p-2 text-muted-foreground hover:text-espresso"><X className="h-4 w-4" /></button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}

function StyleGuide() {
  const looks = [
    { t: "Everyday Chic", d: "Pair with white sneakers and a canvas tote.", img: heroAbaya },
    { t: "Office Elegance", d: "Add a slim belt and a structured bag.", img: laylaImg },
    { t: "Evening Grace", d: "Finish with heels and statement gold earrings.", img: saharImg },
  ];
  return (
    <section id="style" className="scroll-mt-16 bg-sand/50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <FadeUp className="text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-gold">Style Guide</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">One Abaya, Three Moods</h2>
        </FadeUp>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {looks.map((l, i) => (
            <FadeUp key={l.t} delay={i * 100}>
              <div className="group overflow-hidden rounded-2xl bg-card shadow-soft">
                <div className="overflow-hidden">
                  <SafeImage src={l.img} label={l.t} alt={`${l.t} abaya styling`} loading="lazy" className="aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl">{l.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{l.d}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="mx-auto grid max-w-7xl scroll-mt-16 items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
      <FadeUp className="overflow-hidden rounded-2xl">
        <SafeImage src={storyImg} label="Fabric and tailoring" alt="Tailor's hands working with beige fabric and measuring tape" loading="lazy" className="aspect-square w-full" />
      </FadeUp>
      <FadeUp delay={120}>
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Our Story</p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl">Crafted With Intention</h2>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          SEHSHA was born from a simple belief: modest fashion should feel luxurious, modern and effortless. Every piece is
          thoughtfully cut from premium fabrics and finished by hand, so you can move through your day with quiet confidence and grace.
        </p>
      </FadeUp>
    </section>
  );
}

function Footer() {
  const { showToast } = useWishlist();
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setErr("Please enter a valid email address."); return; }
    setErr(""); setEmail(""); showToast("Welcome to SEHSHA ✨");
  };
  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-16 text-center md:px-10">
        <p className="font-display text-4xl tracking-[0.4em]">SEHSHA</p>
        <p className="mt-2 font-display text-lg italic text-ivory/70">Grace in Every Thread.</p>
        <form onSubmit={submit} noValidate className="mt-8 w-full max-w-md">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" aria-label="Email"
              className="min-w-0 flex-1 rounded-full border border-ivory/30 bg-transparent px-5 py-3 text-sm placeholder:text-ivory/50 focus:border-gold focus:outline-none" />
            <button className="rounded-full bg-gold px-6 py-3 text-sm text-ivory hover:opacity-90">Join the Circle</button>
          </div>
          {err && <p className="mt-2 text-left text-xs text-rose">{err}</p>}
        </form>
        <div className="mt-8 flex gap-5">
          <a href="#" aria-label="Instagram" className="hover:text-gold"><Instagram className="h-5 w-5" /></a>
          <a href="#" aria-label="Facebook" className="hover:text-gold"><Facebook className="h-5 w-5" /></a>
          <a href="#" aria-label="TikTok" className="hover:text-gold"><Music2 className="h-5 w-5" /></a>
        </div>
        <p className="mt-10 text-xs text-ivory/60">© 2026 SEHSHA. All rights reserved.</p>
      </div>
    </footer>
  );
}
