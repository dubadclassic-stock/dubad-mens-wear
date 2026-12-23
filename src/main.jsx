import React from "react";
import ReactDOM from "react-dom/client";
import { Instagram, MapPin, MessageCircle, ShoppingBag } from "lucide-react";
import "./index.css";

const products = [
  { name: "Classic Suit", category: "Formal", price: "$89", color: "bg-[#151515]" },
  { name: "Premium Thobe", category: "Traditional", price: "$45", color: "bg-[#ede8dc]" },
  { name: "Casual Shirt", category: "Everyday", price: "$24", color: "bg-[#b8ab95]" }
];

function App() {
  return (
    <main>
      <nav className="fixed inset-x-0 top-0 z-20 flex h-20 items-center justify-between border-b border-black/10 bg-[#F7F5F0]/95 px-6 md:px-12">
        <a href="#" className="font-serif text-xl font-bold tracking-[0.18em]">DUBAD</a>
        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <a href="#collection" className="hover:text-gold">Collection</a>
          <a href="#story" className="hover:text-gold">Our Story</a>
          <a href="#contact" className="hover:text-gold">Visit Us</a>
        </div>
        <button aria-label="Shopping bag" className="rounded-full border border-black/15 p-3">
          <ShoppingBag size={18} />
        </button>
      </nav>

      <section className="grid min-h-screen pt-20 lg:grid-cols-2">
        <div className="flex items-center px-6 py-20 md:px-12 lg:px-16">
          <div className="max-w-xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Doolow, Somalia</p>
            <h1 className="font-serif text-5xl leading-[0.95] md:text-7xl lg:text-8xl">
              Classic style.<br /><span className="italic">Modern man.</span>
            </h1>
            <p className="mt-8 max-w-md text-lg leading-8 text-black/60">
              Refined menswear selected for elegance, comfort, and everyday confidence.
            </p>
            <a href="#collection" className="mt-10 inline-flex bg-obsidian px-7 py-4 text-sm font-semibold text-white transition hover:bg-gold">
              Explore collection
            </a>
          </div>
        </div>
        <div className="relative min-h-[480px] overflow-hidden bg-[#d6cdbd]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(255,255,255,.75),transparent_35%),linear-gradient(135deg,#b4aa96,#e8e1d4)]" />
          <div className="absolute bottom-0 left-1/2 h-[82%] w-[58%] -translate-x-1/2 rounded-t-full bg-[#111] shadow-2xl" />
          <div className="absolute bottom-0 left-1/2 h-[60%] w-[32%] -translate-x-1/2 border-x-[28px] border-t-[22px] border-[#ece8df] bg-[#ece8df]" />
        </div>
      </section>

      <section id="collection" className="px-6 py-24 md:px-12">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">The edit</p>
            <h2 className="font-serif text-4xl md:text-5xl">Signature pieces</h2>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <article key={product.name} className="group">
              <div className={`flex aspect-[4/5] items-center justify-center ${product.color}`}>
                <span className="h-[68%] w-[48%] rounded-t-[45%] bg-white/10 shadow-xl transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex justify-between pt-5">
                <div>
                  <p className="text-xs uppercase tracking-widest text-black/45">{product.category}</p>
                  <h3 className="mt-1 font-serif text-xl">{product.name}</h3>
                </div>
                <p className="font-semibold">{product.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="story" className="mx-6 mb-24 grid overflow-hidden bg-obsidian text-white md:mx-12 lg:grid-cols-2">
        <div className="min-h-80 bg-[#c9b999]" />
        <div className="flex flex-col justify-center p-8 md:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Our story</p>
          <h2 className="mt-5 font-serif text-4xl">Dressed with purpose.</h2>
          <p className="mt-6 leading-8 text-white/65">
            DUBAD brings timeless menswear to Doolow, pairing quality fabrics with personal service.
          </p>
        </div>
      </section>

      <footer id="contact" className="border-t border-black/10 px-6 py-12 md:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-serif text-2xl font-bold tracking-[0.15em]">DUBAD</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-black/55"><MapPin size={15} /> Doolow, Somalia</p>
          </div>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="rounded-full border border-black/15 p-3"><Instagram size={18} /></a>
            <a href="#" aria-label="WhatsApp" className="rounded-full border border-black/15 p-3"><MessageCircle size={18} /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
