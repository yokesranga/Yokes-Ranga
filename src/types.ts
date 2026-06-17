export interface VehicleSpecs {
  power: string;
  acceleration: string;
  topSpeed: string;
  range?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  tagline: string;
  description: string;
  baseMSRP: number;
  category: 'sedan' | 'electric' | 'm' | 'suv';
  badge?: string;
  badgeClass?: string;
  imageUrl: string;
  specs: VehicleSpecs;
}

export interface ConfigOption {
  id: string;
  name: string;
  price: number;
  attribute?: string; // color hex, thumbnail, etc.
}

export interface Configuration {
  vehicleId: string;
  interiorId: string;
  exteriorId: string;
  wheelId: string;
  totalPrice: number;
}

export interface SavedConfiguration {
  id: string;
  vehicle: Vehicle;
  exterior: ConfigOption;
  interior: ConfigOption;
  wheel: ConfigOption;
  totalPrice: number;
  date: string;
}

export interface TestDriveAppointment {
  id: string;
  model: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  location: string;
}
