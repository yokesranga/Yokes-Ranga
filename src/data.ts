import { Vehicle, ConfigOption } from './types';

export const VEHICLES: Vehicle[] = [
  {
    id: 'i7',
    name: 'BMW i7',
    tagline: 'The ultimate pure electric luxury sedan',
    description: 'A masterpiece combining whisper-quiet electric drive and digital innovations. Features ultra-exclusive lounge seating with cashmere-wool inserts, 31-inch rear-theater screen with 8K resolution, and executive comfort styling.',
    baseMSRP: 105700,
    category: 'electric',
    badge: 'Fully Electric',
    badgeClass: 'bg-primary/20 text-primary border border-primary/30',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqHeE8ziGpSauv0g2KhC9Zj-RDRrJUc6sjgznF-oyrcB-aojAxo-S9JJ0Id1BRFBAGah-uQqFwLNZy06O14iSF6XX0MywBdBQ-Z97qW9mlc8yPDov05UvB_e7nuPEFs6BYUUtlNlFY2VXoXdfQe9eqPi4Cr9hFi466rl5Q-MhwpFPVSc2aY8168LxydpsISlCAFk_KCMjvOFiulwOBywxtZtAPVTbOaQbO5BbjpKFdjgMGAciwJfrHe7Bgqa1Rc37e4dPWcqSi4hk',
    specs: {
      power: '536 - 650 HP',
      acceleration: '3.5 - 4.5s (0-60 mph)',
      topSpeed: '155 mph',
      range: 'Up to 321 miles'
    }
  },
  {
    id: 'xm',
    name: 'BMW XM',
    tagline: 'Uncompromising power and presence',
    description: 'An high-performance masterpiece engineered exclusively by BMW M. Merging sports-car agility with dominant luxury SUV styling, wrapping a powerful V8 PHEV hybrid engine.',
    baseMSRP: 159000,
    category: 'm',
    badge: 'M Power',
    badgeClass: 'bg-error-container/20 text-error border border-error/20',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCD7_3EIHKnXVC1McQAo55FJwLkfcVc9C0c-njulWBNX9_Asd3f_0EefspeYIwloBDtkNREJL9QHSyG6kGlmFqimJfEoG6Dr7RRc_NlrM8pSqtF-pC8_7SY3_1erKrSM2q6_RVaq56ZYnxNSKe2DOCljxG1cgHRsJpdPFOWJNw4liBnBOsC0rL8ynu_LxBtUxXJ65LpnmIG-MN8Js9NyVj__DoFdugnEWgjowJQ9QivWO0Z0v4Nj0eFLtH3zgotQWzfWOTuae-EaY',
    specs: {
      power: '644 - 738 HP',
      acceleration: '3.7 - 4.1s (0-60 mph)',
      topSpeed: '168 mph',
      range: 'Up to 30 miles (pure electric)'
    }
  },
  {
    id: 'm8',
    name: 'BMW M8',
    tagline: 'The pinnacle of M performance luxury',
    description: 'The pinnacle of the luxury sports coupe category. Delivers pure racing adrenaline balanced with handcrafted fine leather seating and exquisite modern command cockpit.',
    baseMSRP: 134100,
    category: 'm',
    badge: 'Competition',
    badgeClass: 'bg-white/10 text-on-surface border border-white/20',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAv1t38-Nqe7nu3PEYX88meLDm5RYRQCLb7R1ZcLSra4geyjOpGgyiFbuLMZGMJ5khJrkg0Tkmc2dxBH-vkshVXWHn9FfqXx4TyCi2JjbK7WrSX5kvEoD_nmiBMN5edYZ5y7tdicum25NMYJDoT7az4eKDXsi7YWMKrV21Hi7rPHbs7-VrLZwQ1wzEBm6jp6M0x7J9V8tJpZu2_TE7kk4GqeLlkgeSTj1QG0EUH2Zp2r8X0UaMsc8dGIg-fKCpCRMuKxMEQq5cxaeg',
    specs: {
      power: '617 HP',
      acceleration: '3.0s (0-60 mph)',
      topSpeed: '190 mph',
      range: 'N/A'
    }
  },
  {
    id: 'x7',
    name: 'BMW X7',
    tagline: 'Spacious luxury for the modern family',
    description: 'Commanding scale, refined comfort, and incredible speed. The full-size three-row luxury sports activity vehicle designed to deliver first-class travel on any terrain.',
    baseMSRP: 81900,
    category: 'suv',
    badge: 'Flagship SUV',
    badgeClass: 'bg-primary/10 text-primary border border-primary/20',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoEjCZQBKOk2wIB_2knbwR7HuuinU6HZWo4_V4YCl3jlvXCJ27q7l84GBRQpIqTpt3ClVUrSeDqWeZ8tRfFxeFX3H-7Nw5A8lAcFxHWZAfL41h4Vnqo-D2CU68v_SbWrAWT-9lbVx6YkdB1-8CKqUPXuFrH80W5p0zthaoeo7dzxEta2BfzfDpyD1f7YAiCQdTanOLm3RB-uKttFjvRMU4JSOS9OMjVf9oOx_3YCgjoPi0x1i6RIjODQz3gTR6mjlIzQgIK13ELRE',
    specs: {
      power: '375 - 523 HP',
      acceleration: '4.5 - 5.6s (0-60 mph)',
      topSpeed: '130 mph',
      range: 'N/A'
    }
  }
];

export const INTERIORS: ConfigOption[] = [
  { id: 'int-tartufo', name: 'Merino Leather - Tartufo', price: 0, attribute: '#a1653e' },
  { id: 'int-amarone', name: 'Merino Leather - Amarone', price: 1500, attribute: '#5b2f38' },
  { id: 'int-ivory', name: 'Individual Full Leather - Ivory White', price: 3500, attribute: '#eeede8' },
  { id: 'int-veganza', name: 'Veganza - Black Smoke', price: 0, attribute: '#282828' }
];

export const EXTERIORS: ConfigOption[] = [
  { id: 'ext-frozengrey', name: 'Frozen Deep Grey Metallic', price: 2500, attribute: '#404245' },
  { id: 'ext-black', name: 'Black Sapphire Metallic', price: 0, attribute: '#0a0a0b' },
  { id: 'ext-aventurin', name: 'Aventurin Red Metallic', price: 1200, attribute: '#6b1c23' },
  { id: 'ext-frozenpure', name: 'Frozen Pure Grey Metallic', price: 2500, attribute: '#787d82' }
];

export const WHEELS: ConfigOption[] = [
  { id: 'wh-909m', name: '21" M Aerodynamic 909M', price: 0, attribute: '909M' },
  { id: 'wh-910', name: '22" Individual Multi-Spoke 910', price: 2000, attribute: '910' },
  { id: 'wh-905', name: '20" Star-Spoke 905', price: 0, attribute: '905' }
];
