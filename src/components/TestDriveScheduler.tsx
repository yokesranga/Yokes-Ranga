import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, User, Phone, Mail, CheckCircle2, Ticket, Printer, Compass } from 'lucide-react';
import { TestDriveAppointment } from '../types';
import { VEHICLES } from '../data';

interface TestDriveSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
  presetModel?: string; // preset if triggered from vehicle specific option
}

export default function TestDriveScheduler({ isOpen, onClose, presetModel }: TestDriveSchedulerProps) {
  // Input fields
  const [model, setModel] = useState<string>(presetModel || VEHICLES[0].name);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>('09:00 AM - 11:00 AM');
  const [location, setLocation] = useState<string>('Munich Flagship Atelier (Germany)');

  // Ticket output state
  const [activeAppointment, setActiveAppointment] = useState<TestDriveAppointment | null>(null);

  // Sync if preset model changes
  React.useEffect(() => {
    if (presetModel) {
      setModel(presetModel);
    }
  }, [presetModel]);

  if (!isOpen) return null;

  const locations = [
    'Munich Flagship Atelier (Germany)',
    'Monaco Seafront Showroom (Monaco)',
    'Roppongi Hills Horizon Suite (Tokyo)',
    'Manhattan Elite Studio (New York)'
  ];

  const timeSlots = [
    '09:00 AM - 11:00 AM (Morning Premium)',
    '11:30 AM - 01:30 PM (Midday Runway)',
    '02:00 PM - 04:00 PM (Afternoon Ascent)',
    '04:30 PM - 06:30 PM (Golden Hour Cruise)'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) return;

    const appt: TestDriveAppointment = {
      id: `TD-${Math.floor(100000 + Math.random() * 900000)}`,
      model,
      name,
      email,
      phone,
      date,
      timeSlot: timeSlot.split(' (')[0], // strip category text
      location
    };
    setActiveAppointment(appt);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl rounded-xl glass-card text-on-surface p-6 md:p-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        {activeAppointment ? (
          // Booking Pass/Ticket View
          <div className="flex flex-col gap-6" id="boarding-pass-print">
            <div className="text-center">
              <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-2 animate-pulse" />
              <h3 className="font-display-sm text-xl md:text-2xl font-bold tracking-tight text-on-surface">Test Drive Boarding Pass Issued</h3>
              <p className="text-xs text-on-surface-variant mt-1">Present this passcode to your personal concierge upon arrival.</p>
            </div>

            {/* Boarding Pass Ticket Layout */}
            <div className="border border-primary/20 bg-surface-container-lowest/70 rounded-xl overflow-hidden relative rim-light">
              {/* Outer circle punchouts for ticket effect */}
              <div className="absolute top-[60%] -left-3 w-6 h-6 rounded-full bg-black/80 z-10 border-r border-primary/10"></div>
              <div className="absolute top-[60%] -right-3 w-6 h-6 rounded-full bg-black/80 z-10 border-l border-primary/10"></div>

              {/* Ticket Header */}
              <div className="bg-primary-container/20 p-5 border-b border-outline-variant/10 flex justify-between items-center">
                <div>
                  <span className="font-label-sm text-[10px] text-primary uppercase tracking-widest block">PILOT DESIGNATION</span>
                  <p className="font-bold text-sm text-on-surface mt-1 truncate max-w-[200px]">{activeAppointment.name}</p>
                </div>
                <div className="text-right">
                  <span className="font-label-sm text-[10px] text-primary uppercase tracking-widest block">BOARDING ID</span>
                  <span className="font-mono text-sm text-white font-bold">{activeAppointment.id}</span>
                </div>
              </div>

              {/* Ticket Details */}
              <div className="p-6 grid grid-cols-2 gap-y-4 gap-x-6 text-xs border-b border-dashed border-outline-variant/30">
                <div>
                  <span className="text-on-surface-variant uppercase text-[10px] tracking-wide block">ALLOCATED VEHICLE</span>
                  <span className="font-bold text-on-surface mt-1 block text-sm">{activeAppointment.model}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant uppercase text-[10px] tracking-wide block">SHOWROOM LOCALE</span>
                  <span className="font-semibold text-on-surface mt-1 block leading-tight">{activeAppointment.location.split(' (')[0]}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant uppercase text-[10px] tracking-wide block">SCHEDULE DATE</span>
                  <span className="font-semibold text-primary mt-1 block flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {activeAppointment.date}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant uppercase text-[10px] tracking-wide block">SCHEDULE TIME WINDOW</span>
                  <span className="font-semibold text-primary mt-1 block flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {activeAppointment.timeSlot}</span>
                </div>
              </div>

              {/* Lower barcode section */}
              <div className="p-4 bg-surface-container-low/30 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                <div className="flex items-center gap-3">
                  {/* Pseudo Barcode lines */}
                  <div className="flex gap-0.5 h-8 items-center bg-transparent select-none opacity-80 shrink-0">
                    <div className="w-0.5 h-full bg-on-surface"></div>
                    <div className="w-1.5 h-full bg-on-surface"></div>
                    <div className="w-0.5 h-full bg-on-surface"></div>
                    <div className="w-1 h-full bg-on-surface"></div>
                    <div className="w-0.5 h-full bg-on-surface"></div>
                    <div className="w-0.5 h-full bg-on-surface"></div>
                    <div className="w-1.5 h-full bg-on-surface"></div>
                    <div className="w-0.5 h-full bg-on-surface"></div>
                    <div className="w-1 h-full bg-on-surface"></div>
                    <div className="w-0.5 h-full bg-on-surface"></div>
                    <div className="w-1.5 h-full bg-on-surface"></div>
                    <div className="w-0.5 h-full bg-on-surface"></div>
                  </div>
                  <span className="font-mono text-[10px] text-on-surface-variant">BARCODE SECURE AUTOPASS</span>
                </div>
                <div className="text-[10px] text-outline text-center md:text-right">
                  <span>Please carry a valid Driving Endorsement ID.</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-end mt-4">
              <button
                onClick={() => {
                  setActiveAppointment(null);
                  onClose();
                }}
                className="border border-outline px-5 py-2.5 rounded text-xs uppercase tracking-wider font-label-md hover:bg-surface-variant/40 transition-all cursor-pointer"
              >
                Close Ticket Window
              </button>
              <button
                onClick={handlePrint}
                className="bg-primary text-on-primary font-bold px-5 py-2.5 rounded text-xs uppercase tracking-wider font-label-md hover:bg-opacity-95 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print Boarding Card
              </button>
            </div>
          </div>
        ) : (
          // Form View
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <span className="font-label-sm text-[11px] text-primary uppercase tracking-[0.2em] block mb-1">DRIVING ENCOUNTER</span>
              <h3 className="font-display-sm text-2xl md:text-3xl text-on-surface font-semibold tracking-tight">Schedule Your Driving Test</h3>
              <p className="text-xs text-on-surface-variant">Specify your allocation details to schedule a curated racetrack or open-highway pilot encounter.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Select model */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] text-primary uppercase font-medium">Allocated vehicle</label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="bg-surface-variant/40 border border-outline-variant/30 text-on-surface p-2.5 focus:border-primary focus:outline-none transition-all rounded text-xs"
                >
                  {VEHICLES.map(v => (
                    <option key={v.id} value={v.name} className="bg-surface">
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Showroom location */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] text-primary uppercase font-medium">Showroom Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="bg-surface-variant/40 border border-outline-variant/30 text-on-surface p-2.5 focus:border-primary focus:outline-none transition-all rounded text-xs"
                >
                  {locations.map((loc, i) => (
                    <option key={i} value={loc} className="bg-surface">
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Calendar Date */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] text-primary uppercase font-medium">Select Pilot Date</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-surface-variant/40 border border-outline-variant/30 px-3 py-2 rounded text-xs text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              {/* Flight Time Slot */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] text-primary uppercase font-medium">Prefer Time Frame</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="bg-surface-variant/40 border border-outline-variant/30 text-on-surface p-2.5 focus:border-primary focus:outline-none transition-all rounded text-xs"
                >
                  {timeSlots.map((slot, i) => (
                    <option key={i} value={slot} className="bg-surface">
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Contact Information */}
            <div className="border-t border-outline-variant/15 pt-4 flex flex-col gap-3">
              <span className="font-label-sm text-[10px] text-primary uppercase tracking-wider block">CONTACT DETAILS</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-on-surface-variant uppercase flex items-center gap-1"><User className="w-3 h-3 text-primary" /> Full Name</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sebastian Vettel"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-surface-variant/30 border border-outline-variant/25 px-3 py-2 rounded text-xs text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-on-surface-variant uppercase flex items-center gap-1"><Mail className="w-3 h-3 text-primary" /> Email Address</span>
                  <input
                    type="email"
                    required
                    placeholder="e.g. pilot@vettel.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-surface-variant/30 border border-outline-variant/25 px-3 py-2 rounded text-xs text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-on-surface-variant uppercase flex items-center gap-1"><Phone className="w-3 h-3 text-primary" /> Phone Number</span>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +49 170 123456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-surface-variant/30 border border-outline-variant/25 px-3 py-2 rounded text-xs text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 bg-primary text-on-primary font-bold py-3 rounded-lg font-label-md uppercase tracking-wider text-xs hover:bg-opacity-95 transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-primary/10"
            >
              <Ticket className="w-4 h-4" /> Finalize Pilot Schedule
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
