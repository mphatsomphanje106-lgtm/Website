import { motion } from 'motion/react';
import { Flame, Truck, ArrowRight, Star, MapPin, Instagram, Facebook, Twitter, Phone, ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';

// Common Components
const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a href={href} className="text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-brand-accent transition-colors duration-200">
    {children}
  </a>
);

const Button = ({ children, variant = 'primary', className = '', onClick }: { children: React.ReactNode, variant?: 'primary' | 'accent' | 'outline', className?: string, onClick?: () => void }) => (
  <button
    onClick={onClick}
    className={`
      px-8 py-4 rounded-2xl font-bold uppercase tracking-wider text-xs transition-all duration-300 
      hover:scale-[1.03] active:scale-95 cursor-pointer shadow-lg
      ${variant === 'primary' ? 'bg-brand-primary text-white shadow-brand-primary/20' : variant === 'accent' ? 'bg-brand-accent text-black shadow-brand-accent/20' : 'bg-transparent text-white border-2 border-brand-border hover:border-brand-primary'}
      ${className}
    `}
  >
    {children}
  </button>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <div className="px-4 py-1.5 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary w-fit">
    {children}
  </div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    {
      id: 1,
      name: "Classic Fire",
      price: "$8.99",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500",
      description: "Flame-grilled Angus beef, cheddar, fresh lettuce, and our secret chipotle glaze.",
      tag: "Best Seller"
    },
    {
      id: 2,
      name: "Monster Grill",
      price: "$14.49",
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=500",
      description: "Double 8oz patties, triple cheese, smoked bacon, caramelized onions, and BBQ sauce.",
      tag: "Spicy"
    },
    {
       id: 3,
       name: "Smokehouse BBQ",
       price: "$11.99",
       image: "https://images.unsplash.com/photo-1594212699903-ec8a2eca50f5?q=80&w=500",
       description: "Topped with crunchy onion rings and molasses-infused BBQ hickory smoke sauce.",
       tag: "New"
    }
  ];

  const processSteps = [
    { title: "Select Your Grill", icon: "01", desc: "Choose from our range of 100% Angus beef or plant-based masterpieces." },
    { title: "The High Heat", icon: "02", desc: "Our masters grill your patty over open hardwood flames for that charred perfection." },
    { title: "Rapid Transit", icon: "03", desc: "Packed in thermo-shield bags and dispatched via our flame-runners in minutes." }
  ];

  return (
    <div className="min-h-screen">
      {/* 🔝 Floating Navbar */}
      <nav className={`fixed top-0 left-0 w-full h-[80px] z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-bg/90 backdrop-blur-xl border-b border-brand-border' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto h-full px-6 flex justify-between items-center">
          <div className="font-display text-2xl lg:text-3xl tracking-tighter cursor-pointer">
            BURGER<span className="text-brand-primary">FIRE</span>
          </div>
          
          <div className="hidden md:flex gap-10">
            <NavLink href="#menu">Menu</NavLink>
            <NavLink href="#about">Our Story</NavLink>
            <NavLink href="#locations">Locations</NavLink>
            <NavLink href="#delivery">Delivery</NavLink>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-3 text-white hover:text-brand-accent transition-colors"><ShoppingBag size={20} /></button>
            <Button variant="accent" className="!px-6 !py-3 !text-[10px]">Order Online</Button>
          </div>
        </div>
      </nav>

      {/* 🍔 Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Cinematic Backdrop */}
        <div 
          className="absolute inset-0 z-0 scale-105" 
          style={{ 
            backgroundImage: `linear-gradient(to right, rgba(10,10,10,0.95), rgba(10,10,10,0.7), transparent), url('/src/assets/images/hero_burger_flame_1779006699328.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center right'
          }}
        />
        
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <Badge>Flame Grilled & Fresh</Badge>
            <h1 className="text-7xl md:text-8xl lg:text-[10rem] text-white leading-[0.85] my-8 text-glow-primary">
              TASTE THE <br />
              <span className="text-brand-accent text-glow-accent">REAL FIRE.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-xl font-medium">
              We don't just cook burgers. We master the flame. Experience genuine wood-fired perfection delivered to your door in 30 minutes or less.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Button onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })} className="!px-12 flex items-center gap-3">
                Order Your Burger <ArrowRight size={18} />
              </Button>
              <Button variant="outline" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
                Browse Menu
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 opacity-50 hidden md:block"
        >
          <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
             <div className="w-1 h-2 bg-gray-500 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* 📊 Features Section */}
      <section className="bg-[#0f0f0f] py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-24 opacity-5 rotate-12"><Flame size={400} /></div>
        <div className="section-container grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
           {[
             { icon: <Flame className="text-brand-primary" size={40} />, title: "Live Fire", text: "100% genuine hardwood and charcoal grilling for that unmistakable smoky flavour." },
             { icon: <Truck className="text-brand-accent" size={40} />, title: "Flame Express", text: "Our custom heat-lock bags keep your burger at grill-temp all the way to your door." },
             { icon: <Star className="text-brand-primary" size={40} />, title: "Angus Gold", text: "We exclusively use premium, grass-fed Angus beef prepared daily in our kitchen." }
           ].map((feature, i) => (
             <motion.div 
               key={i}
               whileInView={{ opacity: 1, y: 0 }}
               initial={{ opacity: 0, y: 30 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.2 }}
               className="flex flex-col items-center"
             >
                <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-8 border border-white/10 group hover:border-brand-primary transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-3xl mb-4 tracking-tighter">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed max-w-xs">{feature.text}</p>
             </motion.div>
           ))}
        </div>
      </section>

      {/* 🍔 Discover Menu Section */}
      <section id="menu" className="py-32 bg-brand-bg">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl text-center md:text-left">
              <Badge>Our Favorites</Badge>
              <h2 className="text-5xl md:text-7xl mt-6 lg:text-8xl">The Fire <br/>Selection</h2>
            </div>
            <div className="flex gap-4 justify-center">
              <button className="px-6 py-2 rounded-full border border-brand-primary bg-brand-primary/10 text-brand-primary font-bold text-xs uppercase tracking-widest transition-all hover:bg-brand-primary hover:text-white">Burgers</button>
              <button className="px-6 py-2 rounded-full border border-brand-border text-gray-500 font-bold text-xs uppercase tracking-widest transition-all hover:border-brand-primary hover:text-white">Sides</button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {menuItems.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card group"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                   <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.name} />
                   <div className="absolute top-6 left-6 flex flex-col gap-2">
                     <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded text-[9px] font-black uppercase tracking-widest">{item.tag}</span>
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-brand-card to-transparent opacity-60" />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-3xl tracking-tight">{item.name}</h3>
                    <span className="text-2xl font-display text-brand-accent">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-8">{item.description}</p>
                  <Button variant="outline" className="w-full !px-0">Select & Customize</Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 📖 Our Story Section */}
      <section id="about" className="py-32 bg-[#080808] border-y border-brand-border">
        <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="relative"
           >
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-primary/10 blur-[120px] rounded-full" />
              <div className="relative glass-card aspect-square md:aspect-video lg:aspect-square overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1550950158-d0d960dff51b?q=80&w=800" 
                  alt="Chef at grill" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-brand-primary/20 mix-blend-overlay" />
                <div className="absolute bottom-10 left-10">
                   <span className="text-8xl font-display text-brand-accent opacity-50 italic leading-none">EST. 1994</span>
                </div>
              </div>
           </motion.div>
           <div>
              <Badge>The Heritage</Badge>
              <h2 className="text-5xl md:text-7xl mt-6 mb-10">Born in the <br/><span className="text-brand-primary italic">Deep Heat.</span></h2>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                Burger Fire was born from a simple obsession: why has modern fast food lost its soul? We went back to the roots—real charcoal, seasoned cast-iron, and the unpredictable dance of raw fire.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                 <div>
                    <h4 className="text-2xl text-white mb-2">Wild Oak</h4>
                    <p className="text-sm text-gray-500 italic leading-relaxed">Sourced from sustainable UK woodlands for a light, sweet smoke.</p>
                 </div>
                 <div>
                    <h4 className="text-2xl text-white mb-2">Pure Mineral</h4>
                    <p className="text-sm text-gray-500 italic leading-relaxed">Seasoned with deep-mine Himalayan salts for intensified beef flavor.</p>
                 </div>
              </div>
              <Button variant="outline">Learn our philosophy</Button>
           </div>
        </div>
      </section>

      {/* 🚀 How it Works Section */}
      <section id="delivery" className="py-32 bg-brand-bg">
        <div className="section-container">
           <div className="text-center mb-24">
             <Badge>Seamless Experience</Badge>
             <h2 className="text-5xl md:text-7xl mt-6">From Grill <br/>to Doorstep</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             {processSteps.map((step, i) => (
               <div key={i} className="relative p-10 glass-card bg-brand-card/30 group">
                  <div className="text-8xl font-display absolute -top-10 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">{step.icon}</div>
                  <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mb-8 border border-brand-primary/20">
                     <span className="text-brand-primary font-display text-3xl">{step.icon}</span>
                  </div>
                  <h3 className="text-3xl mb-4">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{step.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* 🎁 BOGO Promotional Banner */}
      <section className="py-20 px-6">
        <motion.div 
          initial={{ opacity: 0, rotate: -1 }}
          whileInView={{ opacity: 1, rotate: 0 }}
          className="max-w-7xl mx-auto glass-card bg-brand-primary p-12 md:p-20 text-center relative overflow-hidden flex flex-col items-center"
        >
          <div className="absolute -left-20 top-0 opacity-10 rotate-12"><Flame size={500} /></div>
          <h2 className="text-6xl md:text-8xl lg:text-[10rem] leading-none mb-6 italic">BOGO FREE</h2>
          <p className="text-xl md:text-2xl font-bold uppercase tracking-[0.2em] mb-12 opacity-90 max-w-2xl">
            Tuesdays are for flames. Buy any signature grill burger and get a fire-classic for absolutely free.
          </p>
          <Button variant="accent" className="!px-16 !py-5 !text-lg">Claim Offer Today</Button>
        </motion.div>
      </section>

      {/* 📱 Mobile App Promo Section */}
      <section className="py-24 bg-brand-bg px-6">
         <div className="max-w-7xl mx-auto glass-card bg-[#111] overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 flex flex-col justify-center">
               <Badge>Exclusive Access</Badge>
               <h2 className="text-5xl md:text-7xl mt-6 mb-8 uppercase leading-tight">Orders taste <br/>better with <span className="text-brand-accent">the App.</span></h2>
               <p className="text-gray-400 mb-10 text-lg leading-relaxed max-w-md">
                 Unlock secret menu items, earn double 'Flame Points' on every order, and skip the line at any location with our mobile express.
               </p>
               <div className="flex flex-wrap gap-4">
                  <button className="bg-white text-black px-8 py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest hover:bg-brand-accent transition-all">Download iOS</button>
                  <button className="bg-brand-border text-white px-8 py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest hover:border-white transition-all border border-brand-border">Android APK</button>
               </div>
            </div>
            <div className="bg-brand-primary/5 relative flex items-center justify-center p-12 overflow-hidden min-h-[400px]">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--brand-primary)_0%,_transparent_70%)] opacity-10" />
               <motion.div 
                 initial={{ y: 50, rotate: 5 }}
                 whileInView={{ y: 0, rotate: 0 }}
                 viewport={{ once: true }}
                 className="w-64 h-[500px] border-[10px] border-brand-card rounded-[40px] shadow-2xl relative bg-black overflow-hidden"
               >
                  <div className="h-full w-full bg-cover bg-center opacity-80" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541533231362-e6e737e46830?q=80&w=500')` }} />
               </motion.div>
            </div>
         </div>
      </section>

      {/* 💬 Customer Feedback */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="section-container">
           <div className="text-center mb-20">
             <Badge>Verified Cravings</Badge>
             <h2 className="text-5xl md:text-7xl mt-6 uppercase">Honest Smoke</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
             {[
               { name: "Jessica Malone", text: "The wood-fired taste is unmistakable. I've tried every burger joint in the city and Burger Fire is consistently at the top. Delivery is shockingly fast.", city: "Manchester" },
               { name: "Robert Styles", text: "Monster Grill is a beast. Finally a burger that actually feels premium and satisfying. The chipotle glaze is a culinary masterpiece.", city: "London" }
             ].map((review, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="p-12 glass-card bg-brand-card flex flex-col justify-between"
               >
                 <div className="flex gap-1 mb-8 text-brand-accent">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                 </div>
                 <p className="text-2xl leading-relaxed italic mb-10">"{review.text}"</p>
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 flex items-center justify-center font-bold text-brand-primary">{review.name[0]}</div>
                   <div>
                     <span className="block font-bold tracking-widest text-xs uppercase">{review.name}</span>
                     <span className="text-[10px] text-gray-500 uppercase tracking-widest">{review.city}</span>
                   </div>
                 </div>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* 🗺️ Delivery/Location CTA */}
      <section className="py-32 bg-brand-primary flex flex-col items-center text-center px-6">
        <div className="max-w-4xl">
          <h2 className="text-7xl md:text-9xl mb-8 leading-none">Find Your <br/>Nearest Fire</h2>
          <p className="text-xl mb-12 font-medium opacity-90">Currently operating 12 locations across the UK with real-time tracking on every order.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center gap-3 bg-black text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 transition-transform">
              <MapPin size={20} className="text-brand-accent" /> Find Location
            </button>
            <button className="flex items-center gap-3 bg-white text-black px-10 py-5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 transition-transform">
              <Truck size={20} className="text-brand-primary" /> Rapid Delivery
            </button>
          </div>
        </div>
      </section>

      {/* 🏮 Footer */}
      <footer className="footer bg-brand-bg pt-32 pb-12 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="font-display text-4xl mb-8 tracking-tighter">
              BURGER<span className="text-brand-primary">FIRE</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Revolutionizing the fast-food experience through ancient flame-grilling techniques and modern logistics.
            </p>
            <div className="flex gap-4">
              <Instagram size={20} className="text-gray-500 cursor-pointer hover:text-brand-accent transition-colors" />
              <Facebook size={20} className="text-gray-500 cursor-pointer hover:text-brand-accent transition-colors" />
              <Twitter size={20} className="text-gray-500 cursor-pointer hover:text-brand-accent transition-colors" />
            </div>
          </div>
          
          <div className="col-span-1">
            <h4 className="text-lg mb-8 tracking-widest">Connect</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-500 uppercase tracking-widest font-bold">
              <li className="hover:text-white cursor-pointer transition-colors">Menu</li>
              <li className="hover:text-white cursor-pointer transition-colors">Locations</li>
              <li className="hover:text-white cursor-pointer transition-colors">Gift Cards</li>
              <li className="hover:text-white cursor-pointer transition-colors">Catering</li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-lg mb-8 tracking-widest">Company</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-500 uppercase tracking-widest font-bold">
              <li className="hover:text-white cursor-pointer transition-colors">Our Story</li>
              <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-white cursor-pointer transition-colors">Press</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms</li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-lg mb-8 tracking-widest uppercase">Newsletter</h4>
            <p className="text-xs text-gray-500 mb-6 uppercase tracking-widest leading-relaxed">Join the heat. Get secret codes and flame-updates weekly.</p>
            <div className="flex gap-2">
               <input type="email" placeholder="YOUR EMAIL" className="bg-brand-card border border-brand-border px-4 py-2 rounded-lg text-[10px] w-full focus:border-brand-primary outline-none transition-all uppercase" />
               <button className="bg-brand-primary text-white p-2 rounded-lg hover:bg-brand-primary/80 transition-all"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-brand-border flex flex-col md:flex-row justify-between items-center text-gray-600 text-[10px] uppercase tracking-widest gap-4">
          <p>&copy; {new Date().getFullYear()} Burger Fire Ltd. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Cookie Settings</span>
            <span className="hover:text-white cursor-pointer">Accessibility</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
