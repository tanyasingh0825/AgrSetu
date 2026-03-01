import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sprout,
  TrendingUp,
  Leaf,
  ShieldCheck,
  Truck,
  Wallet,
  ChevronRight,
  Menu,
  X,
  Droplets,
  Zap,
  CheckCircle2,
  PhoneCall,
  MapPin,
  Map as MapIcon,
  Search,
  Bell,
  Settings,
  LayoutDashboard,
  LogOut,
  ArrowRight,
  Filter,
  User,
  Image,
  Video,
  Camera,
  Play,
  Brain,
  Cpu,
  BarChart3
} from 'lucide-react';

// Import new components
import SellerAuth from './components/SellerAuth';
import SellerDashboard from './components/SellerDashboard';

// --- Components ---

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <nav className={`glass-nav ${scrolled ? 'scrolled' : ''}`} style={{
      padding: scrolled ? '0.8rem 0' : '1.5rem 0',
      transition: 'var(--transition)'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sprout size={32} color="var(--primary)" />
          <span style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.5px', color: 'var(--primary-dark)' }}>AgrSetu</span>
        </Link>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', fontWeight: '500' }}>
          <Link to="/" style={{ color: location.pathname === '/' ? 'var(--primary)' : 'var(--primary-dark)' }}>Home</Link>

          {isLoggedIn ? (
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <Link to="/seller-dashboard" style={{ color: location.pathname === '/seller-dashboard' ? 'var(--primary)' : 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <LayoutDashboard size={18} /> Dashboard
              </Link>
              <button
                onClick={handleLogout}
                style={{ background: 'none', color: '#ff5252', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: '600' }}
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          ) : (
            <Link to="/seller-auth" className="btn-primary" style={{ padding: '8px 20px' }}>
              Seller Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="hero-gradient" style={{ paddingTop: '160px', paddingBottom: '100px' }}>
      <div className="container grid-2" style={{ alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{
            background: 'rgba(45, 90, 39, 0.1)',
            color: 'var(--primary)',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '0.9rem',
            fontWeight: '600',
            marginBottom: '1.5rem',
            display: 'inline-block'
          }}>
            #1 Platform for Parali to Biochar
          </span>
          <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
            Turn Your <span style={{ color: 'var(--primary)' }}>Parali</span> Into Pure Profit
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '500px' }}>
            Don't burn it, earn from it. AgrSetu connects you with biochar producers who value your crop residue based on quality and weight.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/seller-auth" className="btn-primary" style={{ fontSize: '1.1rem' }}>Get Started <ChevronRight size={20} /></Link>
            <button className="glass-panel" style={{ padding: '12px 28px', border: '1px solid #ddd', fontWeight: '600' }}>Check Prices</button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{ position: 'relative' }}
        >
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <div style={{ width: '100%', height: '300px', background: '#e0e0e0', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              {/* Visual placeholder for an image or graphic */}
              <div style={{ padding: '2rem' }}>
                <TrendingUp size={100} color="var(--primary)" strokeWidth={1} />
                <p style={{ marginTop: '1rem', fontWeight: '600' }}>Price Trend: +12% this week</p>
              </div>
            </div>
          </div>
          {/* Decorative floating elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="glass-panel"
            style={{ position: 'absolute', top: '-20px', right: '-20px', padding: '1rem', zIndex: 2 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ background: '#4CAF50', padding: '8px', borderRadius: '50%' }}><CheckCircle2 size={20} color="white" /></div>
              <div>
                <p style={{ fontSize: '0.8rem', fontWeight: '700' }}>Quality Verified</p>
                <p style={{ fontSize: '0.7rem' }}>High Carbon Content</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  return (
    <div className="container" style={{ marginTop: '-50px', position: 'relative', zIndex: 10 }}>
      <div className="grid-3">
        {[
          { icon: <TrendingUp />, title: "Best Price", desc: "Get paid based on carbon quality" },
          { icon: <Truck />, title: "Easy Pickup", desc: "We pick it up directly from your farm" },
          { icon: <ShieldCheck />, title: "Secure Payment", desc: "Direct bank transfer within 24 hours" }
        ].map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="glass-panel"
            style={{ padding: '2rem', textAlign: 'center' }}
          >
            <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              {React.cloneElement(stat.icon, { size: 40 })}
            </div>
            <h3>{stat.title}</h3>
            <p style={{ color: 'var(--text-muted)' }}>{stat.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const BiocharBenefits = () => {
  return (
    <section style={{ padding: '100px 0', background: 'white' }}>
      <div className="container grid-2" style={{ alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <img
            src="/biochar_product_bag_1772036424889.png"
            alt="Biochar Product"
            style={{ width: '100%', borderRadius: '24px', boxShadow: 'var(--shadow)' }}
          />
        </motion.div>
        <div style={{ paddingLeft: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Why Biochar?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Biochar is a charcoal-like substance that's made by burning organic material from agricultural and forestry wastes (also called biomass) in a controlled process called pyrolysis.
          </p>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { icon: <Leaf color="var(--primary)" />, text: "Sequesters carbon for 100+ years" },
              { icon: <Droplets color="#42a5f5" />, text: "Improves soil water retention" },
              { icon: <Zap color="var(--accent)" />, text: "Reduces fertilizer requirement" }
            ].map((item, i) => (
              <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center', fontWeight: '500' }}>
                {item.icon} {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

const PriceCalculator = () => {
  const [quantity, setQuantity] = useState(5);
  const [moisture, setMoisture] = useState(15);
  const [ash, setAsh] = useState(5);

  // Logic for price: base price * quantity * quality factors
  const basePricePerTon = 2500; // Base INR per ton
  const moistureFactor = (100 - moisture) / 85; // Optimal is 15%
  const ashFactor = (30 - ash) / 25; // Lower ash is better

  const estimatedPrice = Math.round(basePricePerTon * quantity * moistureFactor * ashFactor);

  return (
    <section style={{ padding: '100px 0' }}>
      <div className="container grid-2" style={{ gap: '4rem' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Estimate Your Earnings</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Our pricing is transparent. Higher quality parali (low moisture, low ash) that is better for biochar production fetches a higher price.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <label style={{ fontWeight: '600' }}>Quantity (Tonnes)</label>
                <span>{quantity} t</span>
              </div>
              <input type="range" min="1" max="100" value={quantity} onChange={(e) => setQuantity(e.target.value)} />

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', marginTop: '2rem' }}>
                <label style={{ fontWeight: '600' }}>Moisture Content</label>
                <span>{moisture}%</span>
              </div>
              <input type="range" min="5" max="40" value={moisture} onChange={(e) => setMoisture(e.target.value)} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span>Dry</span>
                <span>Wet</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <motion.div
            key={estimatedPrice}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-panel"
            style={{
              padding: '3rem',
              width: '100%',
              background: 'var(--primary)',
              color: 'white',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <h3 style={{ color: 'rgba(255,255,255,0.8)', fontWeight: '400' }}>Estimated Payment</h3>
            <div style={{ fontSize: '4rem', fontWeight: '800', margin: '1rem 0' }}>₹{estimatedPrice.toLocaleString()}</div>
            <p style={{ opacity: 0.8, marginBottom: '2rem' }}>AI-Verified Quality Bonus included*</p>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1.2rem', borderRadius: '15px', marginBottom: '2rem', textAlign: 'left' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
                <Brain size={18} color="white" />
                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Ceres-AI Analysis Engine</span>
              </div>
              <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>Our AI analyzes your media to determine moisture-to-carbon ratio and categorizes it for specific biochar product lines.</p>
            </div>
            <button className="btn-accent" style={{ background: 'white', color: 'var(--primary)', width: '100%' }}>Scan & List Parali</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FormSection = () => {
  const [location, setLocation] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const detectLocation = () => {
    setLoadingLocation(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation(`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
        setLoadingLocation(false);
      }, () => {
        setLoadingLocation(false);
        alert("Location access denied.");
      });
    }
  };

  return (
    <section style={{ background: '#f0f4f0', padding: '100px 0' }}>
      <div className="container">
        <div className="glass-panel" style={{ background: 'white', overflow: 'hidden', display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr' }}>
          <div style={{ background: 'var(--primary)', color: 'white', padding: '3rem' }}>
            <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>List Your Parali</h2>
            <p style={{ opacity: 0.9, marginBottom: '2rem' }}>Fill in the details and our team will visit your farm for a quick quality check and pickup.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '10px' }}><PhoneCall size={20} /></div>
                <div>
                  <p style={{ fontWeight: '600' }}>Call Support</p>
                  <p style={{ fontSize: '0.9rem' }}>+91 1800-AGR-SETU</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '10px' }}><ShieldCheck size={20} /></div>
                <div>
                  <p style={{ fontWeight: '600' }}>Direct Purchase</p>
                  <p style={{ fontSize: '0.9rem' }}>ISO Certified Biochar Unit</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: '3rem' }}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="grid-2">
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Full Name</label>
                  <input type="text" placeholder="e.g. Rajesh Kumar" />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Phone Number</label>
                  <input type="tel" placeholder="+91 XXXX-XXXXXX" />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Village / Location</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input type="text" placeholder="Enter your farm location" value={location || ""} onChange={(e) => setLocation(e.target.value)} />
                  <button
                    type="button"
                    onClick={detectLocation}
                    className="btn-primary"
                    style={{ whiteSpace: 'nowrap', padding: '0 15px' }}
                  >
                    {loadingLocation ? "..." : <MapPin size={20} />}
                  </button>
                </div>
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Crop Type</label>
                  <select>
                    <option>Paddy (Rice)</option>
                    <option>Wheat</option>
                    <option>Sugarcane</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Harvest Date</label>
                  <input type="date" />
                </div>
              </div>

              <div className="grid-2" style={{ marginTop: '0.5rem' }}>
                <div style={{ border: '2px dashed #ddd', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', cursor: 'pointer' }}>
                  <Camera color="var(--primary)" size={32} style={{ marginBottom: '8px' }} />
                  <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>Upload Photo</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Show parali color & texture</p>
                </div>
                <div style={{ border: '2px dashed #ddd', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', cursor: 'pointer' }}>
                  <Play color="var(--primary)" size={32} style={{ marginBottom: '8px' }} />
                  <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>Upload Video</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>360° view of the stash</p>
                </div>
              </div>

              <div style={{ background: '#e3f2fd', padding: '1.2rem', borderRadius: '12px', border: '1px solid #bbdefb' }}>
                <p style={{ fontSize: '0.85rem', color: '#0d47a1', display: 'flex', gap: '10px', alignItems: 'center', fontWeight: '600' }}>
                  <Cpu size={20} />
                  Automated AI Grade Verification
                </p>
                <div style={{ marginTop: '0.8rem', display: 'flex', gap: '15px' }}>
                  <div style={{ flex: 1, padding: '8px', background: 'white', borderRadius: '8px', fontSize: '0.75rem' }}>
                    <span style={{ fontWeight: '800', color: 'var(--primary)' }}>Level 1:</span> High-Carbon (Soil-Grade)
                  </div>
                  <div style={{ flex: 1, padding: '8px', background: 'white', borderRadius: '8px', fontSize: '0.75rem' }}>
                    <span style={{ fontWeight: '800', color: 'var(--accent)' }}>Level 2:</span> Fuel-Grade Char
                  </div>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', width: 'fit-content' }}>Submit for AI Analysis</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- NEW COMPONENT: Buyer Dashboard ---

const Footer = () => {
  return (
    <footer style={{ padding: '60px 0', background: 'var(--primary-dark)', color: 'white' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sprout size={32} color="var(--accent)" />
            <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'white' }}>AgrSetu</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" style={{ opacity: 0.8 }}>Privacy Policy</a>
            <a href="#" style={{ opacity: 0.8 }}>Terms of Service</a>
            <a href="#" style={{ opacity: 0.8 }}>Contact Us</a>
          </div>
          <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>© 2026 AgrSetu. Empowering farmers for a greener future.</p>
        </div>
      </div>
    </footer>
  );
};

const HomePage = () => (
  <>
    <Hero />
    <StatsSection />
    <BiocharBenefits />
    <PriceCalculator />
    <FormSection />
  </>
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sellerData, setSellerData] = useState(null);

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/seller-auth"
            element={<SellerAuth setIsLoggedIn={setIsLoggedIn} setSellerData={setSellerData} />}
          />
          <Route
            path="/seller-dashboard"
            element={<SellerDashboard sellerData={sellerData} />}
          />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
