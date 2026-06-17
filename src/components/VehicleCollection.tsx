import React, { useState } from 'react';
import { ArrowRight, Gauge, Zap, Sparkles, AlertCircle, Info, Landmark } from 'lucide-react';
import { Vehicle } from '../types';
import { VEHICLES } from '../data';

interface VehicleCollectionProps {
  onSelectConfigure: (vehicleId: string) => void;
}

export default function VehicleCollection({ onSelectConfigure }: VehicleCollectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Models' },
    { id: 'sedan', label: 'Luxury Sedans' },
    { id: 'electric', label: 'Electric' },
    { id: 'm', label: 'M Performance' },
    { id: 'suv', label: 'SUVs' }
  ];

  const filteredVehicles = activeCategory === 'all'
    ? VEHICLES
    : VEHICLES.filter(v => v.category === activeCategory || (activeCategory === 'sedan' && (v.id === 'i7' || v.id === 'm8')));

  const handleStartConfigure = (id: string) => {
    setSelectedVehicle(null);
    onSelectConfigure(id);
    const element = document.getElementById('configurator-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto" id="collection-section">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <span className="font-label-md text-xs text-primary uppercase tracking-[0.3em] mb-2 block">The Collection</span>
          <h2 className="font-display-sm text-3xl md:text-4xl lg:text-5xl text-on-surface font-semibold tracking-tight">Curated Masterpieces</h2>
        </div>
        
        {/* Responsive Horizontal filtering */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth w-full md:w-auto">
          {filterTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`font-label-md text-xs uppercase tracking-wider py-2 px-4 rounded-md transition-all whitespace-nowrap cursor-pointer hover:text-primary ${
                activeCategory === tab.id
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredVehicles.map(vehicle => (
          <div
            key={vehicle.id}
            onClick={() => setSelectedVehicle(vehicle)}
            className="glass-card rounded-xl overflow-hidden group cursor-pointer flex flex-col justify-between border border-outline-variant/15"
          >
            <div className="relative h-60 overflow-hidden bg-zinc-900/40">
              <img
                alt={vehicle.name}
                loading="lazy"
                src={vehicle.imageUrl}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {vehicle.badge && (
                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-label-md uppercase tracking-wider ${vehicle.badgeClass}`}>
                  {vehicle.badge}
                </div>
              )}
            </div>
            
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-headline-md text-xl text-on-surface font-bold group-hover:text-primary transition-colors">{vehicle.name}</h3>
                <p className="font-caption text-xs text-on-surface-variant min-h-[32px] mt-1 leading-relaxed">{vehicle.tagline}</p>
              </div>
              
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-outline-variant/10">
                <span className="font-label-md text-xs text-primary font-semibold">
                  ${vehicle.baseMSRP.toLocaleString()} MSRP
                </span>
                <span className="p-1 rounded-full bg-surface-container-high group-hover:bg-primary-container group-hover:translate-x-1.5 transition-all duration-300">
                  <ArrowRight className="w-4 h-4 text-on-surface group-hover:text-primary" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Specification sheet sheet modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-xl glass-card text-on-surface p-6 md:p-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <button
              onClick={() => setSelectedVehicle(null)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <XIcon className="w-6 h-6" />
            </button>

            <span className="font-label-sm text-[11px] text-primary uppercase tracking-[0.2em] block mb-1">Vehicle Blueprint</span>
            <h3 className="font-display-sm text-2xl md:text-3xl text-on-surface font-semibold mb-4">{selectedVehicle.name} Specifications</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start mb-6">
              <div className="rounded-lg overflow-hidden border border-outline-variant/15 relative bg-zinc-900 h-48 sm:h-56 md:h-full min-h-[160px]">
                <img src={selectedVehicle.imageUrl} alt={selectedVehicle.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex flex-col justify-between h-full gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-primary mb-1">{selectedVehicle.tagline}</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{selectedVehicle.description}</p>
                </div>

                <div className="bg-surface-container-low/40 p-4 border border-outline-variant/15 rounded-lg flex flex-col gap-2">
                  <span className="font-label-sm text-[10px] text-primary uppercase tracking-wide">Performance Metrics</span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="bg-surface-container/60 p-2 rounded">
                      <div className="text-on-surface-variant flex items-center gap-1"><Gauge className="w-3 h-3 text-primary" /> Max Power</div>
                      <div className="font-bold text-on-surface text-xs mt-0.5">{selectedVehicle.specs.power}</div>
                    </div>
                    <div className="bg-surface-container/60 p-2 rounded">
                      <div className="text-on-surface-variant flex items-center gap-1"><Zap className="w-3 h-3 text-primary" /> acceleration</div>
                      <div className="font-bold text-on-surface text-xs mt-0.5">{selectedVehicle.specs.acceleration}</div>
                    </div>
                    <div className="bg-surface-container/60 p-2 rounded col-span-2 flex justify-between items-center px-3">
                      <span className="text-on-surface-variant">Top Speed Target limit</span>
                      <span className="font-bold text-on-surface text-xs">{selectedVehicle.specs.topSpeed}</span>
                    </div>
                    {selectedVehicle.specs.range && selectedVehicle.specs.range !== 'N/A' && (
                      <div className="bg-primary/5 p-2 rounded col-span-2 flex justify-between items-center px-3 border border-primary/10">
                        <span className="text-primary font-medium flex items-center gap-1"><Sparkles className="w-3 h-3" /> Electric Range</span>
                        <span className="font-bold text-primary text-xs">{selectedVehicle.specs.range}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-outline-variant/15 pt-4 flex flex-col sm:flex-row gap-3 justify-between items-center">
              <div className="flex items-center gap-2">
                <Landmark className="w-4 h-4 text-primary shrink-0" />
                <span className="text-xs text-on-surface-variant">Starting from <span className="font-semibold text-primary">${selectedVehicle.baseMSRP.toLocaleString()}</span></span>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedVehicle(null)}
                  className="flex-1 sm:flex-initial border border-outline px-4 py-2 rounded text-xs uppercase tracking-wider font-label-md text-on-surface hover:bg-surface-variant/40 transition-all cursor-pointer"
                >
                  Close Specification
                </button>
                <button
                  onClick={() => handleStartConfigure(selectedVehicle.id)}
                  className="flex-1 sm:flex-initial bg-primary text-on-primary px-5 py-2 rounded text-xs uppercase tracking-wider font-label-md hover:bg-opacity-90 transition-all cursor-pointer shadow-md shadow-primary/20 font-bold"
                >
                  Configure This Model
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// Inline fallback since Lucide doesn't have custom X icon directly exported as XIcon in all bundlers
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
