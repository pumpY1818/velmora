import { motion } from "motion/react";
import { ShoppingBag, Search, Menu, ArrowRight, Instagram, Twitter, Facebook, Glasses, Shield, Zap } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-[#E5E1DA]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#FDFCFB]/80 backdrop-blur-md border-b border-[#E5E1DA]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button className="lg:hidden p-2 -ml-2">
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden lg:flex items-center gap-6 text-sm font-medium tracking-wide uppercase">
              <a href="#" className="hover:text-[#8E8B82] transition-colors">Shop All</a>
              <a href="#" className="hover:text-[#8E8B82] transition-colors">Collections</a>
              <a href="#" className="hover:text-[#8E8B82] transition-colors">Our Story</a>
            </div>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-2xl font-serif italic tracking-tight font-semibold">Velmora</h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-[#F5F2EF] rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-[#F5F2EF] rounded-full transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#1A1A1A] rounded-full"></span>
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://picsum.photos/seed/optics-hero/1920/1080" 
              alt="Velmora Hero" 
              className="w-full h-full object-cover brightness-95"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-xl"
            >
              <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase mb-4 text-[#1A1A1A]/60">
                New Collection 2026
              </span>
              <h2 className="text-6xl md:text-8xl font-serif italic leading-[0.9] mb-8">
                Vision <br /> Redefined.
              </h2>
              <p className="text-lg text-[#1A1A1A]/80 mb-10 max-w-md leading-relaxed">
                Precision-engineered eyewear that blends timeless aesthetics with modern optical technology. Crafted for those who see the world differently.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-[#1A1A1A] text-white text-sm font-bold tracking-widest uppercase hover:bg-[#333] transition-all flex items-center gap-2 group">
                  Shop Men
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 border border-[#1A1A1A] text-[#1A1A1A] text-sm font-bold tracking-widest uppercase hover:bg-[#1A1A1A] hover:text-white transition-all">
                  Shop Women
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Collections */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-md">
                <h3 className="text-4xl font-serif italic mb-4">Curated Collections</h3>
                <p className="text-[#1A1A1A]/60">Explore our signature frames, each designed with a specific perspective in mind.</p>
              </div>
              <a href="#" className="text-sm font-bold tracking-widest uppercase border-b border-[#1A1A1A] pb-1 hover:text-[#8E8B82] hover:border-[#8E8B82] transition-all">
                View All Frames
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "The Minimalist", price: "$185", img: "https://picsum.photos/seed/glasses1/800/1000" },
                { name: "The Bold", price: "$210", img: "https://picsum.photos/seed/glasses2/800/1000" },
                { name: "The Classic", price: "$195", img: "https://picsum.photos/seed/glasses3/800/1000" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-[#F5F2EF] mb-6">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-medium mb-1">{item.name}</h4>
                      <p className="text-sm text-[#1A1A1A]/50 uppercase tracking-wider">Handcrafted Acetate</p>
                    </div>
                    <span className="font-medium">{item.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-24 bg-[#F5F2EF]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <img 
                  src="https://picsum.photos/seed/craft/1000/1200" 
                  alt="Craftsmanship" 
                  className="w-full aspect-[3/4] object-cover rounded-sm shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="order-1 lg:order-2">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#1A1A1A]/60 mb-6 block">Our Philosophy</span>
                <h3 className="text-5xl font-serif italic mb-8 leading-tight">Crafted for Clarity, <br /> Designed for Life.</h3>
                <p className="text-lg text-[#1A1A1A]/70 mb-12 leading-relaxed">
                  At Velmora, we believe eyewear is more than a medical necessity—it's an extension of your identity. We combine Italian acetate, German hinges, and Japanese lens technology to create frames that last a lifetime.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm uppercase tracking-wider mb-2">Lifetime Warranty</h5>
                      <p className="text-sm text-[#1A1A1A]/60">We stand by our frames forever.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm uppercase tracking-wider mb-2">Blue Light Tech</h5>
                      <p className="text-sm text-[#1A1A1A]/60">Advanced protection for digital eyes.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 border-t border-[#E5E1DA]">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h3 className="text-3xl font-serif italic mb-6">Join the Velmora Circle</h3>
            <p className="text-[#1A1A1A]/60 mb-10">Sign up for early access to new collections and exclusive optical insights.</p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="flex-1 px-6 py-4 bg-[#F5F2EF] border-none focus:ring-1 focus:ring-[#1A1A1A] outline-none text-sm"
              />
              <button className="px-10 py-4 bg-[#1A1A1A] text-white text-sm font-bold tracking-widest uppercase hover:bg-[#333] transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <h2 className="text-2xl font-serif italic mb-6">Velmora</h2>
              <p className="text-white/50 text-sm leading-relaxed mb-8">
                Premium eyewear for the modern visionary. Designed in London, crafted globally.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white/70 transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white/70 transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white/70 transition-colors"><Facebook className="w-5 h-5" /></a>
              </div>
            </div>
            <div>
              <h5 className="text-xs font-bold tracking-widest uppercase mb-8">Shop</h5>
              <ul className="space-y-4 text-sm text-white/50">
                <li><a href="#" className="hover:text-white transition-colors">Optical Frames</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sunglasses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blue Light</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-bold tracking-widest uppercase mb-8">Support</h5>
              <ul className="space-y-4 text-sm text-white/50">
                <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Care Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Virtual Try-On</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-bold tracking-widest uppercase mb-8">Visit Us</h5>
              <p className="text-sm text-white/50 leading-relaxed">
                124 Regent Street<br />
                London, W1B 5AS<br />
                United Kingdom
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 uppercase tracking-widest">
            <p>© 2026 Velmora Optics. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
