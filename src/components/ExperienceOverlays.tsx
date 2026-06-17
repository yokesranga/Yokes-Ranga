import React, { useState } from 'react';
import { X, MapPin, Calendar, Clock, CheckCircle2, Sparkles, Send, User, Compass, Phone } from 'lucide-react';

interface LoungeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoungeOverlay({ isOpen, onClose }: LoungeModalProps) {
  const [selectedLounge, setSelectedLounge] = useState<string>('monaco');
  const [bookingName, setBookingName] = useState<string>('');
  const [bookingDate, setBookingDate] = useState<string>('');
  const [isBooked, setIsBooked] = useState<boolean>(false);

  if (!isOpen) return null;

  const lounges = [
    {
      id: 'monaco',
      name: 'Monaco Harbor Lounge',
      location: 'Port Hercule, Monaco',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80',
      amenities: ['Yacht Handover', 'Private Michelin chef', 'Cigar salon', 'Helipad access'],
      description: 'Overlooking the azure waters of the Mediterranean, this premier parlor houses our rarest vehicles and provides absolute elite service.'
    },
    {
      id: 'munich',
      name: 'Munich Central Sanctuary',
      location: 'Maximilianstraße, Munich',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80',
      amenities: ['Direct factory pickup', 'Historical museum curator tour', 'Bespoke design studio'],
      description: 'The heartbeat of BMW. Seamlessly integrated with our heritage and the pulse of German performance excellence.'
    },
    {
      id: 'tokyo',
      name: 'Tokyo Horizon Suite',
      location: 'Roppongi Hills, Tokyo',
      image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
      amenities: ['Skyline viewing terrace', 'Advanced VR design suites', 'Sake tasting collection'],
      description: 'Positioned above the glowing metropolis of Tokyo, presenting a panoramic view of automotive futurism.'
    }
  ];

  const activeLounge = lounges.find(l => l.id === selectedLounge) || lounges[0];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingDate) return;
    setIsBooked(true);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl glass-card text-on-surface p-6 md:p-8 custom-scrollbar">
        <button onClick={onClose} className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
          <X className="w-6 h-6" />
        </button>

        <div className="mb-6">
          <span className="font-label-sm text-[11px] text-primary uppercase tracking-[0.2em] block mb-2">Exquisite Sanctuary</span>
          <h3 className="font-display-sm text-2xl md:text-3xl text-on-surface font-semibold">BMW Excellence Lounges</h3>
          <p className="text-on-surface-variant text-sm mt-1">Exclusive access designed for our vehicle owners and bespoke patrons.</p>
        </div>

        {isBooked ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CheckCircle2 className="w-16 h-16 text-primary mb-4 animate-bounce" />
            <h4 className="font-headline-md text-xl font-bold mb-2">Access Invitation Confirmed</h4>
            <p className="text-on-surface-variant max-w-md text-sm mb-6">
              A bespoke concierge agent has verified your owner profile. An digital invitation-pass for the <span className="text-primary font-medium">{activeLounge.name}</span> has been dispatched to your email for {bookingDate}.
            </p>
            <button 
              onClick={() => { setIsBooked(false); setBookingName(''); }}
              className="bg-primary/20 hover:bg-primary hover:text-on-primary text-primary transition-all rounded-lg px-6 py-2 uppercase font-label-md tracking-wider text-xs"
            >
              Configure Another Visit
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Sidebar selection */}
            <div className="md:col-span-4 flex flex-col gap-2">
              <span className="font-label-sm text-xs text-primary/70 uppercase mb-1">Select Sanctuary Location</span>
              {lounges.map(lounge => (
                <button
                  key={lounge.id}
                  onClick={() => setSelectedLounge(lounge.id)}
                  className={`text-left p-3 rounded-lg border transition-all text-sm flex items-center justify-between ${
                    selectedLounge === lounge.id 
                    ? 'bg-primary-container/40 border-primary text-on-surface' 
                    : 'bg-surface-container-low/40 border-outline-variant/10 text-on-surface-variant hover:border-outline-variant/50'
                  }`}
                >
                  <div>
                    <div className="font-semibold">{lounge.name}</div>
                    <div className="text-[11px] text-on-surface-variant flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-primary" /> {lounge.location}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Lounge Info & Booking */}
            <div className="md:col-span-8 flex flex-col gap-6">
              <div className="rounded-lg overflow-hidden relative h-48 md:h-56">
                <img src={activeLounge.image} alt={activeLounge.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                  <div>
                    <h4 className="text-lg font-bold text-white">{activeLounge.name}</h4>
                    <span className="text-xs text-primary flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5" /> {activeLounge.location}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">{activeLounge.description}</p>
                <h5 className="font-label-sm text-xs text-primary uppercase tracking-wider mb-2">Exclusive Private Amenities</h5>
                <div className="grid grid-cols-2 gap-2">
                  {activeLounge.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-on-surface-variant">
                      <Sparkles className="w-3 h-3 text-primary shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Form */}
              <form onSubmit={handleBook} className="bg-surface-container-low/40 p-4 rounded-lg border border-outline-variant/15 flex flex-col gap-3">
                <span className="font-label-sm text-xs text-primary uppercase">Reserve Pass</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] text-on-surface-variant uppercase">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      value={bookingName}
                      onChange={e => setBookingName(e.target.value)}
                      placeholder="e.g. Sebastian Vettel" 
                      className="bg-surface-variant/40 border border-outline-variant/30 px-3 py-1.5 rounded text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] text-on-surface-variant uppercase">Preferred Date</label>
                    <input 
                      type="date" 
                      required 
                      value={bookingDate}
                      onChange={e => setBookingDate(e.target.value)}
                      className="bg-surface-variant/40 border border-outline-variant/30 px-3 py-1.5 rounded text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full bg-primary-container text-on-surface mt-1 py-2 rounded font-label-md uppercase tracking-wider text-xs hover:bg-primary hover:text-on-primary transition-all">
                  Request Elite Access
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// BMW WELT DELIVERY PLANNER
interface WeltModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WeltOverlay({ isOpen, onClose }: WeltModalProps) {
  const [selectedTour, setSelectedTour] = useState<string>('premium');
  const [date, setDate] = useState<string>('');
  const [isBooked, setIsBooked] = useState<boolean>(false);

  if (!isOpen) return null;

  const tours = [
    {
      id: 'premium',
      name: 'Excellence Delivery Experience',
      duration: '4 Hours',
      features: ['Personal customer advisor', 'Curated driving stage debut', 'Complimentary VIP buffet', 'Professional photography portfolio', 'Laser engraved trophy key-ring'],
      price: '$1,200',
      description: 'The ultimate way to start your journey. Watch your tailored supercar ascend from the basement rotary platform directly onto the delivery stage before your driving debut.'
    },
    {
      id: 'architectural',
      name: 'BMW Welt Architectural & Design Tour',
      duration: '2 Hours',
      features: ['Private elite guide', 'Access to closed aerodynamic suites', 'Technical briefing', 'Historic vehicle vault entry'],
      price: '$350',
      description: 'Go deep behind the glass sculpture of Coop Himmelb(l)au. Understand how luxury aesthetics and aerodynamic design converge.'
    }
  ];

  const activeTour = tours.find(t => t.id === selectedTour) || tours[0];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return;
    setIsBooked(true);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-xl glass-card text-on-surface p-6 md:p-8 max-h-[95vh] overflow-y-auto custom-scrollbar">
        <button onClick={onClose} className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
          <X className="w-6 h-6" />
        </button>

        <div className="mb-6">
          <span className="font-label-sm text-[11px] text-primary uppercase tracking-[0.2em] block mb-2">Munich Handover Center</span>
          <h3 className="font-display-sm text-2xl md:text-3xl text-on-surface font-semibold">BMW Welt Experience</h3>
          <p className="text-on-surface-variant text-sm mt-1">Witness the absolute peak of brand heritage, vehicle handover, and precision manufacturing in Munich, Germany.</p>
        </div>

        {isBooked ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CheckCircle2 className="w-16 h-16 text-primary mb-4 animate-pulse" />
            <h4 className="font-headline-md text-xl font-bold mb-2">Welt Experience Confirmed</h4>
            <p className="text-on-surface-variant max-w-md text-sm mb-6">
              Your appointment for the <span className="text-primary font-medium">{activeTour.name}</span> on <span className="text-primary font-semibold">{date}</span> has been provisionally registered. A luxury advisor will reach out to organize flight logistics and VIP boarding.
            </p>
            <button 
              onClick={() => { setIsBooked(false); setDate(''); }}
              className="bg-primary-container text-on-surface hover:bg-primary hover:text-on-primary transition-all rounded px-6 py-2 uppercase font-label-md tracking-wider text-xs"
            >
              Book Another Session
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-4">
              <label className="font-label-sm text-xs text-primary/70 uppercase">Select Welt Program</label>
              <div className="flex flex-col gap-2">
                {tours.map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTour(t.id)}
                    className={`text-left p-4 rounded-lg border transition-all ${
                      selectedTour === t.id 
                      ? 'bg-primary-container/40 border-primary text-on-surface' 
                      : 'bg-surface-container-low/40 border-outline-variant/10 text-on-surface-variant hover:border-outline-variant/30'
                    }`}
                  >
                    <div className="font-bold text-sm flex justify-between items-center">
                      <span>{t.name}</span>
                    </div>
                    <div className="flex text-[11px] gap-2 mt-1.5 text-on-surface-variant">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-primary" /> {t.duration}</span>
                      <span className="text-primary font-semibold">{t.price}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-surface-container-low/50 p-4 rounded-lg border border-outline-variant/10 mt-2">
                <span className="font-label-sm text-[10px] text-primary uppercase block mb-1">Scenic Backdrop</span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  The monumental BMW dual cone and suspension roofs stand as a symbol of futuristic industrial poetry. Ensure your travel aligns with Munich local times to experience maximum light brilliance.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <h4 className="font-label-sm text-xs text-primary uppercase mb-2">Program Details</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-4">{activeTour.description}</p>
                
                <h5 className="font-label-sm text-[10px] text-primary/80 uppercase mb-2">Included Master Features</h5>
                <ul className="flex flex-col gap-1.5 mb-4">
                  {activeTour.features.map((f, i) => (
                    <li key={i} className="text-[11px] text-on-surface-variant flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <form onSubmit={handleBook} className="bg-surface-container-medium/30 p-4 rounded border border-outline-variant/10">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] text-on-surface-variant uppercase">Select Visit Date</label>
                  <input 
                    type="date" 
                    required 
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="bg-surface/65 border border-outline-variant/30 px-3 py-1.5 rounded text-xs text-on-surface focus:outline-none focus:border-primary"
                  />
                  <button type="submit" className="bg-primary text-on-primary font-label-md uppercase tracking-wider text-xs py-2 rounded mt-2 hover:bg-opacity-90 transition-all cursor-pointer">
                    Submit Welt Reservation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 24/7 CONCIERGE CHAT DESK
interface ConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'concierge' | 'user';
  text: string;
  time: string;
}

export function ConciergeOverlay({ isOpen, onClose }: ConciergeModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      sender: 'concierge',
      text: 'Good day. Welcome to the BMW Excellence Concierge desk. I am Sebastian, your personal automotive companion. How may I refine your ownership experience or bespoke design session today?',
      time: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);

  if (!isOpen) return null;

  const suggestOptions = [
    'How do I customize the Merino Leather Tartufo?',
    'What is the delivery time for the BMW i7?',
    'Can you tell me about the BMW Welt delivery events?',
    'Schedule a bespoke call with a dealer advisor.'
  ];

  const triggerReply = (userQuery: string) => {
    setIsTyping(true);
    setTimeout(() => {
      let reply = '';
      const query = userQuery.toLowerCase();

      if (query.includes('leather') || query.includes('tartufo') || query.includes('customize')) {
        reply = 'Our bespoke Merino Leather in Tartufo uses sustainable circular organic tannins sourced directly from family-run Bavarian mills. It offers unmatched tactile softness and high breathability, ideally paired with the Frozen Deep Grey exterior finish.';
      } else if (query.includes('delivery') || query.includes('i7') || query.includes('time')) {
        reply = 'Bespoke hand-crafted models like the BMW i7 are manufactured at our Dingolfing plant. Due to high demand of individualized trims, standard production-to-port pipeline spans approximately 8-12 weeks. We track your build via live digital telemetry.';
      } else if (query.includes('welt') || query.includes('munich')) {
        reply = 'The BMW Welt Handover is the pinnacle delivery experience. For non-European buyers, our global concierge coordinates customs registration, shipping port assignment, and temporary transit plates so you can test your vehicle on the Autobahn immediately after pickup.';
      } else if (query.includes('dealer') || query.includes('advisor') || query.includes('schedule') || query.includes('call')) {
        reply = 'Understood. I compile your configuration specs. Our senior client advisor will call you within 15 minutes at your registered profile number. We look forward to confirming your tailored allocation.';
      } else {
        reply = 'An elegant request. As the BMW Excellence Concierge, I can assist you with test-drive logistics, bespoke options, and custom engineering queries. I am placing your request to our flagship Munich support desk for immediate follow-up.';
      }

      setMessages(prev => [
        ...prev,
        {
          id: String(Date.now()),
          sender: 'concierge',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;
    const cleanText = textToSend;
    setInputText('');

    setMessages(prev => [
      ...prev,
      {
        id: String(Date.now() - 10),
        sender: 'user',
        text: cleanText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    triggerReply(cleanText);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl h-[85vh] rounded-xl glass-card text-on-surface flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-outline-variant/25 flex justify-between items-center bg-surface-container-low/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center border border-primary/20 relative">
              <span className="text-primary font-bold text-sm">B</span>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-surface"></span>
            </div>
            <div>
              <h4 className="font-bold text-sm text-on-surface">Flagpiece Companion</h4>
              <span className="text-[11px] text-primary/95 flex items-center gap-1"><Sparkles className="w-3 h-3" /> Live 24/7 BMW Specialist</span>
            </div>
          </div>
          <button onClick={onClose} className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Panel */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 custom-scrollbar">
          {messages.map(msg => (
            <div key={msg.id} className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-0.5">{msg.sender === 'user' ? 'Your Client Profile' : 'Concierge (Sebastian)'}</span>
              <div className={`p-3.5 rounded-lg text-xs leading-relaxed ${
                msg.sender === 'user' 
                ? 'bg-primary-container/60 text-on-surface border border-primary/20 rounded-tr-none' 
                : 'bg-surface-container-high/60 text-on-surface-variant border border-outline-variant/10 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
              <span className="text-[9px] text-outline-variant mt-1">{msg.time}</span>
            </div>
          ))}

          {isTyping && (
            <div className="self-start max-w-[80%] flex flex-col items-start">
              <span className="text-[9px] text-on-surface-variant uppercase mb-1">Sebastian is writing...</span>
              <div className="bg-surface-container-high/40 p-3 rounded-lg flex gap-1 items-center border border-outline-variant/10">
                <span className="w-2 h-2 rounded-full bg-primary animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-primary animate-bounce delay-100"></span>
                <span className="w-2 h-2 rounded-full bg-primary animate-bounce delay-200"></span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggest chips */}
        <div className="p-3 border-t border-outline-variant/10 flex gap-2 overflow-x-auto no-scrollbar bg-surface-container-lowest/30 select-none">
          {suggestOptions.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleSend(opt)}
              className="text-[11px] text-on-surface-variant hover:text-primary hover:border-primary/50 transition-colors whitespace-nowrap bg-surface-container-high/40 border border-outline-variant/15 px-3 py-1.5 rounded-full cursor-pointer shrink-0"
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Input box */}
        <form 
          onSubmit={e => { e.preventDefault(); handleSend(inputText); }}
          className="p-3 border-t border-outline-variant/20 flex gap-2 bg-surface-container-lowest"
        >
          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder="Type your premium inquiry here..."
            className="flex-1 bg-surface-container-high/40 border border-outline-variant/20 px-4 py-2.5 rounded text-xs text-on-surface focus:outline-none focus:border-primary/60 transition-all placeholder:text-outline"
          />
          <button 
            type="submit" 
            disabled={!inputText.trim()}
            className="bg-primary-container hover:bg-primary hover:text-on-primary text-primary transition-all p-3 rounded flex items-center justify-center cursor-pointer disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
