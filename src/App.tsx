import { motion } from 'motion/react';
import { Flame, Truck, ArrowRight, Star } from 'lucide-react';

// Shared components
const Button = ({ children, variant = 'primary', className = '', onClick }: { children: React.ReactNode, variant?: 'primary' | 'accent' | 'dark', className?: string, onClick?: () => void }) => (
  <button
    onClick={onClick}
    className={`
      px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs transition-all duration-200 
      hover:scale-[1.03] active:scale-95 cursor-pointer
      ${variant === 'primary' ? 'bg-brand-primary text-white' : variant === 'accent' ? 'bg-brand-accent text-black' : 'bg-brand-card text-white border border-brand-border'}
      ${className}
    `}
  >
    {children}
  </button>
);

const Badge = ({ children, color = 'accent' }: { children: React.ReactNode, color?: 'accent' | 'primary' }) => (
  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${color === 'accent' ? 'bg-brand-accent/10 text-brand-accent' : 'bg-brand-primary text-white'} w-fit`}>
    {children}
  </div>
);

export default function App() {
  const menuItems = [
    {
      id: 1,
      name: "Classic Fire",
      price: "$8.99",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500",
      badge: "Popular"
    },
    {
      id: 2,
      name: "Monster Grill",
      price: "$14.49",
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=500",
      badge: "Hot"
    }
  ];

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      {/* 🔝 Navbar */}
      <nav className="h-[70px] border-b border-brand-border px-8 md:px-12 flex justify-between items-center z-50">
        <div className="font-display text-2xl lg:text-3xl tracking-tighter cursor-pointer">
          BURGER<span className="text-brand-primary">FIRE</span>
        </div>
        <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-widest text-gray-400">
          <a href="#menu" className="hover:text-brand-accent transition-colors">Menu</a>
          <a href="#" className="hover:text-brand-accent transition-colors">Locations</a>
          <a href="#" className="hover:text-brand-accent transition-colors">Rewards</a>
          <a href="#" className="hover:text-brand-accent transition-colors">Support</a>
        </div>
        <Button variant="accent" className="!px-4 !py-2">Order Now</Button>
      </nav>

      {/* 🍱 Main Bento Grid */}
      <main className="flex-1 p-4 md:p-10 lg:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1400px] mx-auto">
          
          {/* 🔥 Hero Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 lg:row-span-2 bento-card bg-gradient-to-br from-[#1a0500] to-brand-bg flex flex-col justify-end min-h-[400px] group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:rotate-12 transition-transform duration-700">
              <Flame size={300} />
            </div>
            <div className="relative z-10 p-4">
              <Badge color="primary">Flame Grilled</Badge>
              <h1 className="text-7xl md:text-8xl lg:text-9xl mb-4 leading-[0.9] text-brand-accent text-glow-accent">
                SMOKY<br />INTENSE
              </h1>
              <p className="max-w-md text-gray-400 text-sm md:text-base mb-8 leading-relaxed">
                Experience the authentic taste of wood-fired beef patties and secret chipotle glaze. Delivered hot to your door within minutes.
              </p>
              <div className="flex gap-4">
                <Button className="flex items-center gap-2">Explore Menu <ArrowRight size={14}/></Button>
              </div>
            </div>
          </motion.div>

          {/* 🎁 Promo Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bento-card bg-brand-primary p-8 flex items-center justify-between group"
          >
            <div className="relative z-10 w-2/3">
              <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-2 leading-none">BOGO FREE</h2>
              <p className="text-white/80 text-sm max-w-[200px]">Today only: Purchase any signature burger & get a classic for free.</p>
              <Button variant="accent" className="mt-6">Claim Now</Button>
            </div>
            <div className="text-8xl md:text-9xl opacity-20 group-hover:scale-110 transition-transform">🔥</div>
          </motion.div>

          {/* 🍔 Item Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bento-card flex flex-col gap-4 group"
          >
            <div className="relative bg-[#222] rounded-2xl overflow-hidden aspect-video">
               <img src={menuItems[0].image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={menuItems[0].name} />
               <div className="absolute top-3 right-3"><Badge>{menuItems[0].badge}</Badge></div>
            </div>
            <div>
              <h3 className="text-xl mb-1">{menuItems[0].name}</h3>
              <div className="text-2xl text-brand-accent font-display">{menuItems[0].price}</div>
            </div>
            <Button variant="dark" className="mt-auto !py-2">Add to bag</Button>
          </motion.div>

          {/* 🍔 Item Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bento-card flex flex-col gap-4 group"
          >
            <div className="relative bg-[#222] rounded-2xl overflow-hidden aspect-video">
               <img src={menuItems[1].image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={menuItems[1].name} />
               <div className="absolute top-3 right-3"><Badge>{menuItems[1].badge}</Badge></div>
            </div>
            <div>
              <h3 className="text-xl mb-1">{menuItems[1].name}</h3>
              <div className="text-2xl text-brand-accent font-display">{menuItems[1].price}</div>
            </div>
            <Button variant="dark" className="mt-auto !py-2">Add to bag</Button>
          </motion.div>

          {/* 📊 Status Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bento-card flex items-center justify-around text-center py-10"
          >
            <div className="px-4 border-r border-brand-border last:border-none w-full">
              <span className="block font-display text-4xl text-brand-primary mb-1">24/7</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest">Grilling</span>
            </div>
            <div className="px-4 border-r border-brand-border last:border-none w-full">
              <span className="block font-display text-4xl text-brand-primary mb-1">12m</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest">Avg Delivery</span>
            </div>
            <div className="px-4 last:border-none w-full">
              <span className="block font-display text-4xl text-brand-primary mb-1">100%</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest">Angus Beef</span>
            </div>
          </motion.div>

          {/* 📱 CTA Card */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="lg:col-span-2 bento-card bg-brand-accent text-black flex items-center justify-center cursor-pointer group"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-center group-hover:tracking-widest transition-all">ORDER NOW ONLINE</h2>
          </motion.div>

          {/* 💬 Testimonials */}
          <div className="bento-card bg-[#252525] lg:col-span-1 border-l-4 border-brand-primary">
            <div className="flex gap-1 mb-4 text-brand-accent">
               {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
            </div>
            <p className="text-xs italic text-gray-400 mb-4 leading-relaxed">"Best burgers in town! Fast delivery and amazing taste. The smoky flavor is addictive."</p>
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">- Alex R.</span>
          </div>

          <div className="bento-card lg:col-span-1 flex flex-col items-center justify-center text-center">
            <Truck size={32} className="text-brand-accent mb-4" />
            <h4 className="text-lg">Real-time tracking</h4>
            <p className="text-[10px] text-gray-500 uppercase mt-2">Live GPS status</p>
          </div>

          <div className="bento-card lg:col-span-2 bg-gradient-to-tr from-brand-bg to-[#111] flex items-center gap-6">
             <div className="p-4 bg-brand-primary/10 rounded-2xl"><Flame className="text-brand-primary" size={32} /></div>
             <div>
               <h4 className="text-xl text-brand-accent">Secret Smoke Recipe</h4>
               <p className="text-xs text-gray-400 mt-1 max-w-xs">We use a blend of cherry and oak wood to create our signature flavor profile.</p>
             </div>
          </div>

        </div>
      </main>

      {/* 🏮 Footer */}
      <footer className="p-12 text-center text-gray-600 border-t border-brand-border">
        <div className="font-display text-xl mb-4 tracking-tighter">
          BURGER<span className="text-brand-primary">FIRE</span>
        </div>
        <p className="text-[10px] uppercase tracking-[0.2em]">Flame Grilled Since 2024</p>
        <div className="mt-8 text-[10px]">
          &copy; {new Date().getFullYear()} Burger Fire. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
