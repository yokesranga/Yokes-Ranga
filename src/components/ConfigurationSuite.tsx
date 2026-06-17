import { useState, useEffect, FormEvent } from 'react';
import { Sparkles, Save, Trash2, ShieldCheck, HelpCircle, FileText, CalendarCheck } from 'lucide-react';
import { Vehicle, ConfigOption, SavedConfiguration } from '../types';
import { VEHICLES, INTERIORS, EXTERIORS, WHEELS } from '../data';

interface ConfigurationSuiteProps {
  selectedVehicleId: string;
  onVehicleChange: (id: string) => void;
  onBookTestDrive: (modelName: string) => void;
}

export default function ConfigurationSuite({
  selectedVehicleId,
  onVehicleChange,
  onBookTestDrive
}: ConfigurationSuiteProps) {
  // Config states
  const [activeModel, setActiveModel] = useState<Vehicle>(VEHICLES[0]);
  const [activeInterior, setActiveInterior] = useState<ConfigOption>(INTERIORS[0]);
  const [activeExterior, setActiveExterior] = useState<ConfigOption>(EXTERIORS[0]);
  const [activeWheel, setActiveWheel] = useState<ConfigOption>(WHEELS[0]);

  // Saved garage state
  const [savedGarage, setSavedGarage] = useState<SavedConfiguration[]>([]);
  const [garageMessage, setGarageMessage] = useState<string | null>(null);

  // Sync state when parent passes an updated vehicleId
  useEffect(() => {
    const found = VEHICLES.find(v => v.id === selectedVehicleId);
    if (found) {
      setActiveModel(found);
    }
  }, [selectedVehicleId]);

  // Load garage from localStorage on init
  useEffect(() => {
    const local = localStorage.getItem('bmw_garage');
    if (local) {
      try {
        const parsed = JSON.parse(local);
        // Map saved IDs back to real vehicles/options to ensure structure
        const validated: SavedConfiguration[] = parsed.map((item: any) => {
          const v = VEHICLES.find(vehicle => vehicle.id === item.vehicleId) || VEHICLES[0];
          const ext = EXTERIORS.find(o => o.id === item.exteriorId) || EXTERIORS[0];
          const jnt = INTERIORS.find(o => o.id === item.interiorId) || INTERIORS[0];
          const wh = WHEELS.find(o => o.id === item.wheelId) || WHEELS[0];
          return {
            id: item.id,
            vehicle: v,
            exterior: ext,
            interior: jnt,
            wheel: wh,
            totalPrice: v.baseMSRP + ext.price + jnt.price + wh.price,
            date: item.date || new Date().toLocaleDateString()
          };
        });
        setSavedGarage(validated);
      } catch (err) {
        console.error('Failed to parse garage configs', err);
      }
    }
  }, []);

  // Calculate sum totals
  const currentTotal = activeModel.baseMSRP + activeInterior.price + activeExterior.price + activeWheel.price;

  const handleSaveToGarage = (e: FormEvent) => {
    e.preventDefault();
    const newBuild: SavedConfiguration = {
      id: String(Date.now()),
      vehicle: activeModel,
      exterior: activeExterior,
      interior: activeInterior,
      wheel: activeWheel,
      totalPrice: currentTotal,
      date: new Date().toLocaleDateString()
    };

    const updatedGarage = [newBuild, ...savedGarage];
    setSavedGarage(updatedGarage);

    // Save lightweight IDs to localStorage
    const savedPayload = updatedGarage.map(g => ({
      id: g.id,
      vehicleId: g.vehicle.id,
      exteriorId: g.exterior.id,
      interiorId: g.interior.id,
      wheelId: g.wheel.id,
      date: g.date
    }));
    localStorage.setItem('bmw_garage', JSON.stringify(savedPayload));

    setGarageMessage(`Success: ${activeModel.name} build saved to your Private Garage.`);
    setTimeout(() => setGarageMessage(null), 4000);
  };

  const handleDeleteSaved = (id: string) => {
    const filtered = savedGarage.filter(g => g.id !== id);
    setSavedGarage(filtered);
    const savedPayload = filtered.map(g => ({
      id: g.id,
      vehicleId: g.vehicle.id,
      exteriorId: g.exterior.id,
      interiorId: g.interior.id,
      wheelId: g.wheel.id,
      date: g.date
    }));
    localStorage.setItem('bmw_garage', JSON.stringify(savedPayload));
  };

  const handleLoadSavedBuild = (build: SavedConfiguration) => {
    setActiveModel(build.vehicle);
    onVehicleChange(build.vehicle.id);
    setActiveExterior(build.exterior);
    setActiveInterior(build.interior);
    setActiveWheel(build.wheel);
    
    // Smooth scroll back to form
    const formElement = document.getElementById('bespoke-form-top');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 px-6 bg-surface-container relative overflow-hidden" id="configurator-section">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#3e2723 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10" id="bespoke-form-top">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="font-label-md text-xs text-primary uppercase tracking-[0.3em] mb-2 block animate-pulse">Personalized Atelier</span>
          <h2 className="font-display-sm text-3xl md:text-5xl text-on-surface font-semibold tracking-tight">Tailor Your Excellence</h2>
          <p className="font-body-md text-on-surface-variant max-w-xl mx-auto mt-2">
            Define every detail of your future BMW through our bespoke configuration suite.
          </p>
        </div>

        {/* Workspace layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Live Visual Preview and Specifications Summary */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-card rounded-2xl rim-light overflow-hidden p-4 relative bg-black/45">
              <span className="font-label-sm text-[10px] text-primary/70 uppercase tracking-widest absolute top-4 left-4 z-10">ATELIER STAGE</span>
              
              <div className="h-64 sm:h-72 w-full rounded-xl overflow-hidden relative group mt-4">
                <img 
                  src={activeModel.imageUrl} 
                  alt={activeModel.name} 
                  className="w-full h-full object-cover transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-5">
                  <div className="w-full flex justify-between items-end">
                    <div>
                      <h4 className="text-xl font-bold text-white leading-tight">{activeModel.name}</h4>
                      <p className="text-[11px] text-primary/95 italic">{activeExterior.name}</p>
                    </div>
                    <span className="font-bold text-lg text-primary">${currentTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Selection Specs Row */}
              <div className="grid grid-cols-3 gap-2 mt-4 text-[10px] text-on-surface-variant text-center divide-x divide-outline-variant/15">
                <div>
                  <span className="uppercase text-[9px] text-outline block">EXTERIOR PAINT</span>
                  <p className="font-semibold text-on-surface mt-1 truncate">{activeExterior.name.replace(' Metallic', '')}</p>
                </div>
                <div>
                  <span className="uppercase text-[9px] text-outline block">CABIN MATERIAL</span>
                  <p className="font-semibold text-on-surface mt-1 truncate">{activeInterior.name.replace('Merino Leather - ', '')}</p>
                </div>
                <div>
                  <span className="uppercase text-[9px] text-outline block">WHEEL SPEC</span>
                  <p className="font-semibold text-on-surface mt-1 truncate">{activeWheel.name}</p>
                </div>
              </div>
            </div>

            {/* Spec breakdown box */}
            <div className="p-5 rounded-2xl bg-surface-container-low/40 border border-outline-variant/15 flex flex-col gap-3">
              <h4 className="font-label-sm text-xs text-primary uppercase tracking-wider flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-primary" /> Atelier Specifications Guide</h4>
              <div className="flex flex-col gap-2.5 text-xs">
                <div className="flex justify-between items-center py-1.5 border-b border-outline-variant/10 text-on-surface-variant">
                  <span>Base Vehicle MSRP</span>
                  <span className="font-medium text-on-surface">${activeModel.baseMSRP.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-outline-variant/10 text-on-surface-variant">
                  <span>Exterior Finish ({activeExterior.name})</span>
                  <span className="font-medium text-on-surface">
                    {activeExterior.price > 0 ? `+$${activeExterior.price.toLocaleString()}` : 'Included'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-outline-variant/10 text-on-surface-variant">
                  <span>Cabin Comfort ({activeInterior.name})</span>
                  <span className="font-medium text-on-surface">
                    {activeInterior.price > 0 ? `+$${activeInterior.price.toLocaleString()}` : 'Included'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-outline-variant/10 text-on-surface-variant">
                  <span>Wheel Configuration ({activeWheel.name})</span>
                  <span className="font-medium text-on-surface">
                    {activeWheel.price > 0 ? `+$${activeWheel.price.toLocaleString()}` : 'Included'}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 text-primary font-bold text-sm">
                  <span>Estimated Bespoke Total</span>
                  <span>${currentTotal.toLocaleString()} MSRP</span>
                </div>
              </div>

              {/* Book Call Buttons */}
              <div className="grid grid-cols-2 gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => onBookTestDrive(activeModel.name)}
                  className="bg-primary/10 text-primary border border-primary/20 py-2.5 rounded text-xs uppercase font-label-md tracking-wider hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CalendarCheck className="w-3.5 h-3.5" /> Schedule Test Drive
                </button>
                <div className="bg-surface-container-high/40 text-[10px] text-on-surface-variant flex items-center justify-center gap-1.5 px-3 rounded text-center border border-outline-variant/10">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" /> German Handcrafted
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Custom Configuration Form */}
          <form onSubmit={handleSaveToGarage} className="lg:col-span-7 glass-card p-6 md:p-8 rounded-2xl rim-light bg-black/60 flex flex-col gap-6">
            
            {garageMessage && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs rounded-lg animate-fade-in">
                {garageMessage}
              </div>
            )}

            {/* Selector: VEHICLE MODEL */}
            <div className="flex flex-col gap-2">
              <label className="font-label-sm text-xs text-primary uppercase">Select Base Masterpiece</label>
              <select
                value={activeModel.id}
                onChange={(e) => {
                  const val = e.target.value;
                  const found = VEHICLES.find(v => v.id === val);
                  if (found) {
                    setActiveModel(found);
                    onVehicleChange(val); // Sync back to container
                  }
                }}
                className="bg-surface-variant/40 border border-outline-variant/30 text-on-surface p-3.5 focus:border-primary focus:outline-none transition-all rounded-lg text-sm"
              >
                {VEHICLES.map(v => (
                  <option key={v.id} value={v.id} className="bg-surface text-on-surface">
                    {v.name} (Base MSRP: ${v.baseMSRP.toLocaleString()})
                  </option>
                ))}
              </select>
            </div>

            {/* Selector: EXTERIOR PAINT (using interactive circle swatches) */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <label className="font-label-sm text-xs text-primary uppercase">Exterior Finish Paint</label>
                <span className="text-[11px] text-on-surface-variant font-medium">{activeExterior.name} (+${activeExterior.price.toLocaleString()})</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {EXTERIORS.map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setActiveExterior(opt)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-xs cursor-pointer ${
                      activeExterior.id === opt.id
                      ? 'bg-primary-container/30 border-primary text-on-surface'
                      : 'bg-surface-container-low/40 border-outline-variant/15 text-on-surface-variant hover:border-outline-variant/50'
                    }`}
                  >
                    <span 
                      className="w-4 h-4 rounded-full border border-white/20 shrink-0" 
                      style={{ backgroundColor: opt.attribute }}
                    />
                    <span>{opt.name.replace(' Metallic', '')}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selector: INTERIOR LEATHER (swatches) */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <label className="font-label-sm text-xs text-primary uppercase">Bespoke Interior Leather</label>
                <span className="text-[11px] text-on-surface-variant font-medium">{activeInterior.name} (+${activeInterior.price.toLocaleString()})</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {INTERIORS.map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setActiveInterior(opt)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-xs cursor-pointer ${
                      activeInterior.id === opt.id
                      ? 'bg-primary-container/30 border-primary text-on-surface'
                      : 'bg-surface-container-low/40 border-outline-variant/15 text-on-surface-variant hover:border-outline-variant/50'
                    }`}
                  >
                    <span 
                      className="w-4 h-4 rounded-full border border-white/20 shrink-0" 
                      style={{ backgroundColor: opt.attribute }}
                    />
                    <span>{opt.name.replace('Merino Leather - ', '').replace('Individual Full Leather - ', '')}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selector: WHEELS */}
            <div className="flex flex-col gap-2">
              <label className="font-label-sm text-xs text-primary uppercase">Custom Wheel Design</label>
              <select
                value={activeWheel.id}
                onChange={(e) => {
                  const found = WHEELS.find(w => w.id === e.target.value);
                  if (found) setActiveWheel(found);
                }}
                className="bg-surface-variant/40 border border-outline-variant/30 text-on-surface p-3.5 focus:border-primary focus:outline-none transition-all rounded-lg text-sm"
              >
                {WHEELS.map(w => (
                  <option key={w.id} value={w.id} className="bg-surface text-on-surface">
                    {w.name} (+${w.price.toLocaleString()})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-container text-on-surface mt-4 py-4 rounded-lg font-label-md uppercase tracking-widest text-xs hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-xl shadow-primary/10 flex items-center justify-center gap-2 cursor-pointer font-bold"
            >
              <Save className="w-4 h-4" /> Save Build to Private Garage
            </button>
          </form>

        </div>

        {/* Private Garage Section (persisted configurations) */}
        {savedGarage.length > 0 && (
          <div className="mt-16 pt-12 border-t border-outline-variant/15">
            <h3 className="font-headline-lg text-lg text-on-surface uppercase tracking-wider mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" /> Your Private Garage Selection ({savedGarage.length})
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedGarage.map(g => (
                <div 
                  key={g.id} 
                  className="p-5 rounded-xl border border-outline-variant/15 bg-surface-container-lowest/45 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-sm text-on-surface">{g.vehicle.name}</span>
                      <span className="text-[11px] text-primary/95 font-semibold">${g.totalPrice.toLocaleString()}</span>
                    </div>
                    <span className="text-[10px] text-outline-variant block mt-0.5">Saved on {g.date}</span>
                    
                    <div className="flex flex-col gap-1.5 mt-3 text-[11px] text-on-surface-variant border-t border-outline-variant/5 pt-3">
                      <div className="flex justify-between">
                        <span>Paint:</span>
                        <span className="text-on-surface truncate max-w-[150px]">{g.exterior.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Interior:</span>
                        <span className="text-on-surface truncate max-w-[150px]">{g.interior.name.replace('Merino Leather - ', '')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>wheels:</span>
                        <span className="text-on-surface truncate max-w-[150px]">{g.wheel.attribute} Wheel</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleLoadSavedBuild(g)}
                      className="flex-1 bg-surface-container-high hover:bg-primary-container hover:text-on-surface-variant py-2 rounded text-[11px] uppercase font-label-md transition-all cursor-pointer text-center text-on-surface"
                    >
                      Retrieve Build
                    </button>
                    <button
                      onClick={() => handleDeleteSaved(g.id)}
                      className="border border-red-950/50 hover:bg-red-950/20 text-red-400 p-2 rounded transition-all cursor-pointer"
                      title="Delete Build"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
