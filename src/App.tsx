import { useState, useEffect } from 'react';
import { Globe, Leaf, Cpu, Award, Share2, ArrowRight, Sparkles, Shield, User, Star, MapPin } from 'lucide-react';
import { VEHICLES } from './data';
import ShaderBackground from './components/ShaderBackground';
import VehicleCollection from './components/VehicleCollection';
import ConfigurationSuite from './components/ConfigurationSuite';
import TestDriveScheduler from './components/TestDriveScheduler';
import { LoungeOverlay, WeltOverlay, ConciergeOverlay } from './components/ExperienceOverlays';

export default function App() {
  // Sync selected model between collection catalog and configurator
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(VEHICLES[0].id);

  // Experience overlay states
  const [isLoungeOpen, setIsLoungeOpen] = useState(false);
  const [isWeltOpen, setIsWeltOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);

  // Test drive reservation state
  const [isTestDriveOpen, setIsTestDriveOpen] = useState(false);
  const [testDrivePresetModel, setTestDrivePresetModel] = useState<string | undefined>(undefined);

  // User Profile drawer state
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [savedBuildCount, setSavedBuildCount] = useState<number>(0);

  // Sticky Navbar state
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Initial check for garage items
    const local = localStorage.getItem('bmw_garage');
    if (local) {
      try {
        const parsed = JSON.parse(local);
        setSavedBuildCount(parsed.length);
      } catch (_) {}
    }

    // Set up a custom event listener or interval to poll garage item count
    const interval = setInterval(() => {
      const stored = localStorage.getItem('bmw_garage');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setSavedBuildCount(parsed.length);
        } catch (_) {}
      } else {
        setSavedBuildCount(0);
      }
    }, 1500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const handleHeroTestDrive = () => {
    setTestDrivePresetModel(undefined);
    setIsTestDriveOpen(true);
  };

  const handleConfigTestDrive = (modelName: string) => {
    setTestDrivePresetModel(modelName);
    setIsTestDriveOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen text-on-surface relative font-sans select-none overflow-x-hidden pt-16">
      
      {/* Dynamic Cinematic WebGL Silk background layer */}
      <ShaderBackground />

      {/* Top Sticky Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-outline-variant/10 ${
        isScrolled 
        ? 'py-3 bg-surface/90 backdrop-blur-2xl shadow-xl shadow-black/60' 
        : 'py-5 bg-surface/50 backdrop-blur-md'
      }`}>
        <div className="flex justify-between items-center max-w-7xl px-6 mx-auto">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-semibold text-lg md:text-xl tracking-tighter text-on-surface cursor-pointer hover:text-primary transition-colors active:scale-95"
            id="nav-logo"
          >
            BMW EXCELLENCE
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex gap-8 items-center">
            <button 
              onClick={() => scrollToSection('collection-section')} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-on-surface-variant hover:text-primary transition-all duration-300 cursor-pointer"
            >
              Models
            </button>
            <button 
              onClick={() => scrollToSection('about-section')} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-on-surface-variant hover:text-primary transition-all duration-300 cursor-pointer"
            >
              Heritage
            </button>
            <button 
              onClick={() => scrollToSection('configurator-section')} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-on-surface-variant hover:text-primary transition-all duration-300 cursor-pointer"
            >
              Configure
            </button>
            <button 
              onClick={() => setIsLoungeOpen(true)} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-on-surface-variant hover:text-primary transition-all duration-300 cursor-pointer"
            >
              Prestige
            </button>
            <button 
              onClick={() => setIsWeltOpen(true)} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-on-surface-variant hover:text-primary transition-all duration-300 cursor-pointer"
            >
              Welt Experience
            </button>
            <button 
              onClick={() => setIsConciergeOpen(true)} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-on-surface-variant hover:text-primary transition-all duration-300 cursor-pointer"
            >
              Bespoke Assistance
            </button>
          </div>

          {/* Actions Icons */}
          <div className="flex items-center gap-5 relative">
            {/* Language Selector */}
            <button 
              onClick={() => alert("BMW Excellence operates in global diplomatic English. Standard showrooms available in Munich, Monaco, Tokyo, and Manhattan.")}
              className="text-on-surface hover:text-primary transition-colors cursor-pointer"
              title="Global Regions"
            >
              <Globe className="w-5 h-5" />
            </button>
            
            {/* User Profile / Stored garage count badge indicator */}
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="text-on-surface hover:text-primary transition-colors cursor-pointer relative"
              title="Your Garage Profile"
            >
              <User className="w-5 h-5" />
              {savedBuildCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-on-primary text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {savedBuildCount}
                </span>
              )}
            </button>

            {/* Micro Profile Dropdown Drawer */}
            {isProfileOpen && (
              <div className="absolute right-0 top-8 w-64 p-4 rounded-xl glass-card text-on-surface rim-light bg-black/95 z-50 text-xs flex flex-col gap-3 animate-fade-in">
                <div className="flex justify-between items-center border-b border-outline-variant/15 pb-2">
                  <span className="font-bold text-primary">Owner Profile</span>
                  <button onClick={() => setIsProfileOpen(false)} className="text-[10px] uppercase text-on-surface-variant hover:text-primary">Close</button>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/25 border border-primary/25 flex items-center justify-center">
                    <Star className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-medium text-on-surface">Diplomatic Diplomat</h5>
                    <p className="text-[10px] text-outline">Excellence Tier Account</p>
                  </div>
                </div>
                <div className="bg-surface-container-low/40 p-2.5 rounded border border-outline-variant/10">
                  <div className="flex justify-between text-[11px] text-on-surface-variant">
                    <span>Saved Garage Trims:</span>
                    <span className="font-bold text-primary">{savedBuildCount} Build(s)</span>
                  </div>
                  {savedBuildCount > 0 ? (
                    <button 
                      onClick={() => { setIsProfileOpen(false); scrollToSection('configurator-section'); }}
                      className="mt-2 text-[10px] uppercase text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Retrieve Saved Specs <ArrowRight className="w-3 h-3" />
                    </button>
                  ) : (
                    <p className="text-[9px] text-outline-variant mt-1.5">No custom builds stored. Browse specifications to get started.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Container Layout */}
      <main className="relative">
        
        {/* HERO INTENTION PRESENTATION */}
        <section className="min-h-[92vh] flex flex-col justify-center px-6 md:px-20 max-w-7xl mx-auto relative overflow-hidden">
          <div className="max-w-4xl z-10 py-12">
            <span className="font-label-md text-xs text-primary uppercase tracking-[0.42em] mb-4 block animate-pulse">Handcrafted Engineering</span>
            <h1 className="font-display-lg text-4xl sm:text-6xl lg:text-7xl text-on-surface font-extrabold tracking-tight leading-tight mb-6">
              Engineering Emotion. <br />
              <span className="text-primary italic font-light font-sans tracking-wide">Driving the Future.</span>
            </h1>
            <p className="text-on-surface-variant text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-10">
              Experience precision German engineering, luxury craftsmanship, and exhilarating performance redefined for a new era of mobility.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('collection-section')}
                className="bg-primary-container text-on-surface px-8 py-3.5 rounded-lg text-xs uppercase tracking-widest font-label-md font-bold hover:bg-primary hover:text-on-primary transition-all duration-400 shadow-lg shadow-primary/10 cursor-pointer"
              >
                Explore Models
              </button>
              <button 
                onClick={handleHeroTestDrive}
                className="border border-outline text-on-surface px-8 py-3.5 rounded-lg text-xs uppercase tracking-widest font-label-md font-bold hover:bg-surface-variant transition-all duration-400 backdrop-blur-md cursor-pointer"
              >
                Schedule a Test Drive
              </button>
            </div>
          </div>

          {/* Stats Bar at footer offset */}
          <div className="absolute bottom-10 left-6 right-6 md:left-20 md:right-20 grid grid-cols-2 lg:grid-cols-4 gap-6 py-4 px-6 border-t border-outline-variant/15 bg-white/[0.02] backdrop-blur-md rounded-xl rim-light">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-semibold text-primary">140+</span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-wider mt-0.5">Countries Served</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-semibold text-primary">2.5M+</span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-wider mt-0.5">Vehicles Delivered</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-semibold text-primary">85</span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-wider mt-0.5">Innovation Awards</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-semibold text-primary">10M+</span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-wider mt-0.5">Global Customers</span>
            </div>
          </div>
        </section>

        {/* HERITAGE SPLIT ABOUT SECTION */}
        <section className="py-24 bg-surface-container-lowest/70 border-y border-outline-variant/10" id="about-section">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Spotlighted Headlight/Laser LED Image card */}
            <div className="relative h-[420px] sm:h-[520px] overflow-hidden rounded-2xl group border border-outline-variant/10 shadow-2xl">
              <img 
                alt="BMW Innovation headlight detail"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhaPzWQYuoXDaSP6e0qRdW1M7t0Y5E28XMSwqBgd9iZAI4U3lCp9aoTsIlTaY5CHfAFsOqouU-LBJ_HROK8phvuAQOpGLTux2iY-CjQM6Fx-gef21ZsWh5YSN9fWXJMc8kYPHarPw7hq4frCE-aUSrB6KZxAaZsD_QK9A9m0cGHbBU5yFfytwy-ODeOnVEGTpBJnl4a3LKAq2gnlE90uc91WfRjhOAD92XViZtJAQ-HOIbRAXxV_G4D9bmds_UGB0h985ZVLRHXBw" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-75"></div>
            </div>

            {/* Details panel */}
            <div className="flex flex-col gap-6">
              <span className="font-label-md text-xs text-primary uppercase tracking-[0.3em] block">Legacy of Excellence</span>
              <h2 className="font-display-sm text-3xl md:text-4xl text-on-surface font-semibold tracking-tight">Pioneering the Path of Innovation</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                For over a century, BMW has stood at the intersection of performance and prestige. Today, we are redefining what luxury means by fusing exhilarating speed with sustainable technology. Every stitch in our leather, every line in our chassis, and every kilowatt in our electric drive is a testament to our relentless pursuit of perfection.
              </p>

              {/* Highlight bullet points */}
              <div className="flex flex-col gap-5 mt-2">
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-primary-container/40 border border-primary/20 rounded-lg text-primary">
                    <Leaf className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Sustainable Luxury</h4>
                    <p className="text-xs text-on-surface-variant mt-1">Circular economy principles applied to every component of our manufacturing process.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-primary-container/40 border border-primary/20 rounded-lg text-primary">
                    <Cpu className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Next-Gen Intelligence</h4>
                    <p className="text-xs text-on-surface-variant mt-1">Integrated AI systems that learn your preferences for an intuitive driving experience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CURATED VEHICLES COLLECTION */}
        <VehicleCollection onSelectConfigure={(vid) => setSelectedVehicleId(vid)} />

        {/* BESPOKE TAILOR CONFIGURATION WORKSPACE */}
        <ConfigurationSuite 
          selectedVehicleId={selectedVehicleId} 
          onVehicleChange={(vid) => setSelectedVehicleId(vid)}
          onBookTestDrive={handleConfigTestDrive}
        />

        {/* LUXURY EXPERIENCES OVERLAY COLUMNS */}
        <section className="py-24 px-6 max-w-7xl mx-auto border-t border-outline-variant/15" id="experience-section">
          <span className="font-label-md text-xs text-primary uppercase tracking-[0.3em] mb-3 block text-center">Bespoke Concierge Portal</span>
          <h2 className="font-display-sm text-3xl md:text-4xl text-on-surface font-semibold text-center mb-12">Luxury Experiences</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* The Lounge Card */}
            <div className="flex flex-col gap-4 p-6 rounded-2xl glass-card text-on-surface border border-outline-variant/10">
              <div className="h-1 bg-primary/40 w-16 mb-2"></div>
              <h3 className="text-xl font-bold text-on-surface">The Lounge</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Step into our exclusive owner lounges. A sanctuary designed for the discerning individual, where fine dining meets automotive passion.
              </p>
              <button 
                onClick={() => setIsLoungeOpen(true)}
                className="text-xs text-primary flex items-center gap-1.5 hover:gap-3 transition-all cursor-pointer font-semibold uppercase tracking-wider mt-auto pt-4"
              >
                Discover Locations <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* BMW Welt Card */}
            <div className="flex flex-col gap-4 p-6 rounded-2xl glass-card text-on-surface border border-outline-variant/10">
              <div className="h-1 bg-primary/40 w-16 mb-2"></div>
              <h3 className="text-xl font-bold text-on-surface">BMW Welt</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                The heart of the brand. Witness the birth of excellence in Munich and experience a vehicle handover like no other in the world.
              </p>
              <button 
                onClick={() => setIsWeltOpen(true)}
                className="text-xs text-primary flex items-center gap-1.5 hover:gap-3 transition-all cursor-pointer font-semibold uppercase tracking-wider mt-auto pt-4"
              >
                Plan Your Visit <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Concierge Card */}
            <div className="flex flex-col gap-4 p-6 rounded-2xl glass-card text-on-surface border border-outline-variant/10">
              <div className="h-1 bg-primary/40 w-16 mb-2"></div>
              <h3 className="text-xl font-bold text-on-surface">Concierge Desk</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Your personal gateway to the BMW world. 24/7 dedicated support for maintenance, flight travel, global deliveries, and bespoke vehicle requests.
              </p>
              <button 
                onClick={() => setIsConciergeOpen(true)}
                className="text-xs text-primary flex items-center gap-1.5 hover:gap-3 transition-all cursor-pointer font-semibold uppercase tracking-wider mt-auto pt-4"
              >
                Connect Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="relative w-full py-16 bg-surface-container-lowest/80 border-t border-outline-variant/10 z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl px-6 mx-auto">
          {/* Brand Intro Column */}
          <div className="md:col-span-1">
            <div className="font-bold text-lg md:text-xl tracking-tighter text-on-surface mb-3">BMW EXCELLENCE</div>
            <p className="text-xs text-on-tertiary-container max-w-xs leading-relaxed">
              Crafting the future of mobility with precision, luxury, and an unwavering commitment to engineering excellence.
            </p>
          </div>

          {/* Core Navigation Column */}
          <div>
            <h4 className="font-label-md text-xs text-primary uppercase tracking-wider mb-4 font-bold">The Brand</h4>
            <ul className="flex flex-col gap-2 text-xs">
              <li><button onClick={() => alert("Sustainability: We reduce lifecycle production footprints by up to 50% via recycling raw aluminum and leather scraps.")} className="text-on-tertiary-container hover:text-primary transition-colors cursor-pointer text-left">Sustainability</button></li>
              <li><button onClick={() => alert("Careers: Join our flagship Munich engineering hubs and luxury design divisions.")} className="text-on-tertiary-container hover:text-primary transition-colors cursor-pointer text-left">Careers</button></li>
              <li><button onClick={() => alert("Innovation: Our engineering works range from organic solid-state cells to level-3 automated piloting.")} className="text-on-tertiary-container hover:text-primary transition-colors cursor-pointer text-left">Innovation</button></li>
              <li><button onClick={() => setIsConciergeOpen(true)} className="text-on-tertiary-container hover:text-primary transition-colors cursor-pointer text-left text-primary">Contact Atelier</button></li>
            </ul>
          </div>

          {/* Legal Rules Column */}
          <div>
            <h4 className="font-label-md text-xs text-primary uppercase tracking-wider mb-4 font-bold">Quick Links</h4>
            <ul className="flex flex-col gap-2 text-xs">
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("Legal Notice: BMW Excellence represents a digital interactive showcase of customized luxury automobiles."); }} className="text-on-tertiary-container hover:text-primary transition-colors">Legal Notice</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: Your configurations are stored locally on your device for maximum private secure data hygiene."); }} className="text-on-tertiary-container hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("Cookie Policy: We do not employ tracking cookie pixels. This represents a cookie-less luxury workspace."); }} className="text-on-tertiary-container hover:text-primary transition-colors">Cookie Policy</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("Newsletter: Subscribe to our closed private brochures list via of your next test drive scheduling."); }} className="text-on-tertiary-container hover:text-primary transition-colors">Newsletter</a></li>
            </ul>
          </div>

          {/* Social connections Column */}
          <div>
            <h4 className="font-label-md text-xs text-primary uppercase tracking-wider mb-4 font-bold">Follow Us</h4>
            <div className="flex gap-4 items-center">
              <button onClick={() => alert("Shared showcase link copyable from address bar. Stored builds are secured locally in your garage profile.")} className="p-2 border border-outline-variant/15 hover:border-primary rounded-full hover:text-primary text-on-tertiary-container transition-all cursor-pointer">
                <Share2 className="w-4 h-4" />
              </button>
              <button onClick={() => alert("BMW global certified dealership locator: connect directly via your verified phone schedule.")} className="p-2 border border-outline-variant/15 hover:border-primary rounded-full hover:text-primary text-on-tertiary-container transition-all cursor-pointer">
                <Shield className="w-4 h-4" />
              </button>
              <button onClick={() => alert("Munich, Germany flagship coordinate: GPS 48.1772° N, 11.5562° E")} className="p-2 border border-outline-variant/15 hover:border-primary rounded-full hover:text-primary text-on-tertiary-container transition-all cursor-pointer flex items-center justify-center">
                <Award className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-outline mt-3 leading-relaxed">
              Experience certified by the Munich High-Performance M Division.
            </p>
          </div>
        </div>

        <div className="mt-12 max-w-7xl px-6 mx-auto border-t border-outline-variant/5 pt-6 text-center">
          <p className="text-[10px] text-on-tertiary-container uppercase tracking-widest leading-loose">
            © 2026 BMW AG. ALL RIGHTS RESERVED. THE ULTIMATE DRIVING MACHINE.
          </p>
        </div>
      </footer>

      {/* OVERLAY PORTALS AND DIALOGS */}
      <LoungeOverlay isOpen={isLoungeOpen} onClose={() => setIsLoungeOpen(false)} />
      
      <WeltOverlay isOpen={isWeltOpen} onClose={() => setIsWeltOpen(false)} />
      
      <ConciergeOverlay isOpen={isConciergeOpen} onClose={() => setIsConciergeOpen(false)} />
      
      <TestDriveScheduler 
        isOpen={isTestDriveOpen} 
        onClose={() => setIsTestDriveOpen(false)} 
        presetModel={testDrivePresetModel}
      />
      
    </div>
  );
}
