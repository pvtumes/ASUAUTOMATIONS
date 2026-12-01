/**
 * Central business configuration for ASU Automations.
 * Unfilled optional or legal fields (gstin, udyam, partnershipRegistration,
 * establishmentYear, workshopDetails, mission, vision, department) remain
 * hidden in the UI until populated.
 */
export const CONTACT_CONFIG = {
  phone: {
    display: '+91 96733 56154',
    hrefValue: '+919673356154',
    isConfigured: true,
  },
  phones: [
    { display: '+91 96733 56154', hrefValue: '+919673356154', department: '' },
    { display: '+91 84217 93761', hrefValue: '+918421793761', department: '' },
    { display: '+91 86230 89230', hrefValue: '+918623089230', department: '' },
  ],
  whatsapp: {
    display: '+91 96733 56154',
    number: '919673356154',
    isConfigured: true,
  },
  email: {
    display: 'asuautomations@gmail.com',
    address: 'asuautomations@gmail.com',
    isConfigured: true,
  },
  emailRelay: {
    provider: 'web3forms',
    // Set VITE_WEB3FORMS_ACCESS_KEY in .env OR paste your Web3Forms key below
    web3formsAccessKey: '299f7eca-b8b0-4bd2-aafa-acdf7f557999',
  },
  address: {
    line1: 'First Floor, Highway Towers, Mumbai-Pune Road, Kalbhor Nagar, Chinchwad',
    city: 'Pimpri-Chinchwad',
    state: 'Maharashtra',
    country: 'India',
    postalCode: '411019',
    isConfigured: true,
  },
  businessHours: {
    display: 'Mon–Sat: 10:00 AM – 10:00 PM IST · Sun: 10:00 AM – 3:00 PM IST',
    weekdays: 'Mon – Sat: 10:00 AM – 10:00 PM IST',
    sunday: 'Sunday: 10:00 AM – 3:00 PM IST',
    isConfigured: true,
  },
};

export const COMPANY_INFO = {
  name: 'ASU Automations',
  brandingTagline: 'Automate · Optimize · Grow',
  legalNote:
    'Independent industrial spare-parts supplier and CNC/VMC repair & maintenance solutions provider. Brand names, control systems, and part numbers are referenced strictly for identification and compatibility purposes.',
  tagline: 'Reliable CNC & VMC Spare Parts and Industrial Maintenance Solutions.',
  locationShort: 'Chinchwad, Pimpri-Chinchwad, Pune, India',
  confirmedBrands: ['Fanuc', 'Siemens', 'Mitsubishi Electric', 'Yaskawa'],
  legal: {
    gstin: '',
    udyam: '',
    partnershipRegistration: '',
  },
  about: {
    establishmentYear: '',
    workshopDetails: '',
    mission: '',
    vision: '',
  },
  repairPolicies: {
    testing:
      'All supplied and serviced components undergo functional bench testing before dispatch.',
    warranty:
      'No standard repair warranty is offered; service terms and feasibility are confirmed per assessment.',
  },
  serviceCoverage: [
    'Pune Industrial Belt',
    'Pimpri-Chinchwad (PCMC)',
    'Bhosari MIDC',
    'Chakan MIDC',
    'Talegaon & Ranjangaon',
    'Nearby Industrial Areas',
  ],
  courierRepairCoverage:
    'Send-in / courier repair support across Maharashtra for servo drives, spindle drives, CNC displays, HMIs, I/O cards, and power supply modules.',
  supplyScope: 'Pan-India sourcing and dispatch of CNC/VMC spares across manufacturing regions.',
  businessActivities: [
    'CNC and VMC machine spare-parts supply',
    'Industrial automation components',
    'Electrical and control cabinet components',
    'CNC/VMC machine repair and troubleshooting',
    'Servo motor and drive repair support',
    'Spindle maintenance and repair support',
    'Preventive maintenance and technical assistance',
  ],
  sourcingApproach: [
    {
      title: 'Multi-Source Component Procurement',
      description:
        'Components are sourced through multiple manufacturers, industrial distributors, and component suppliers across India to address both current-generation and legacy CNC/VMC requirements.',
    },
    {
      title: 'Part-Number & Compatibility Verification',
      description:
        'Enquiries are cross-checked by OEM part number, frame size, electrical rating, feedback interface, and machine specification prior to quotation.',
    },
    {
      title: 'Transparent Availability & Lead-Time Quotes',
      description:
        'Because industrial spares vary by make and revision, availability and dispatch timelines are confirmed individually against each quotation request.',
    },
  ],
  values: [
    {
      code: '01',
      title: 'Technical Accuracy',
      description:
        'Careful verification of part numbers, drive revisions, encoder specifications, and mechanical tolerances before sourcing or repair.',
    },
    {
      code: '02',
      title: 'Dependable Communication',
      description:
        'Straightforward reporting on lead times, diagnostic findings, and repair feasibility without exaggerated promises.',
    },
    {
      code: '03',
      title: 'Production Uptime Focus',
      description:
        'Practical support structured around minimizing unplanned CNC/VMC machine downtime for workshops and manufacturing plants.',
    },
    {
      code: '04',
      title: 'Independent Sourcing Flexibility',
      description:
        'Broad supplier access across India enables sourcing options for multi-brand machine floors rather than single-OEM lock-in.',
    },
  ],
};
