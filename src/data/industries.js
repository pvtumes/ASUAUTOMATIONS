import { MEDIA } from '../assets/media';

export const INDUSTRIES_LIST = [
  {
    id: 'automotive-manufacturing',
    code: 'IND-01',
    name: 'Automotive Manufacturing',
    summary:
      'Tier-1, Tier-2, and component machining suppliers operating high-duty CNC turning and VMC lines across Pune and Chakan-Ranjangaon corridors.',
    equipmentFocus: 'Multi-axis VMCs, CNC turning centers, automated pallet & ATC systems',
    supportNeeds: [
      'Rapid replacement sourcing for limit switches, encoders, and servo cables',
      'Spindle and drive fault isolation to minimize line stoppages',
      'Preventive cabinet electrical and lubrication system inspections',
    ],
    image: MEDIA.cncFacility.src,
    imageAlt: MEDIA.cncFacility.alt,
  },
  {
    id: 'precision-engineering',
    code: 'IND-02',
    name: 'Precision Engineering',
    summary:
      'Tool rooms, die & mold shops, and close-tolerance component manufacturers where axis repeatability and spindle health directly govern surface finish.',
    equipmentFocus: '3-axis & 5-axis VMCs, high-RPM spindles, precision ball screw axes',
    supportNeeds: [
      'Precision angular contact spindle bearings and ball screw support units',
      'Spindle runout, drawbar clamping, and thermal troubleshooting',
      'Controller display, keypad, and MPG handwheel replacements',
    ],
    image: MEDIA.cncVmcHero.src,
    imageAlt: MEDIA.cncVmcHero.alt,
  },
  {
    id: 'industrial-manufacturing',
    code: 'IND-03',
    name: 'Industrial Manufacturing',
    summary:
      'Pump, valve, hydraulic, and heavy equipment plants relying on mixed fleets of legacy and modern CNC machinery.',
    equipmentFocus: 'Horizontal & vertical machining centers, heavy-duty CNC lathes',
    supportNeeds: [
      'Cross-brand spare sourcing for discontinued or legacy control panels',
      'Electrical cabinet switchgear, contactors, and 24V DC power modules',
      'Axis drive repair evaluation and cooling assembly replacements',
    ],
    image: MEDIA.electricalCabinet.src,
    imageAlt: MEDIA.electricalCabinet.alt,
  },
  {
    id: 'machine-shops',
    code: 'IND-04',
    name: 'CNC / VMC Machine Shops',
    summary:
      'Job-work and batch-machining units that require dependable access to replacement wear parts and practical troubleshooting support.',
    equipmentFocus: 'Standard 3-axis VMCs, CNC lathes, job-shop machining cells',
    supportNeeds: [
      'Telescopic way covers, wipers, lubrication pumps, and coolant valves',
      'ATC tool pocket fingers, proximity sensors, and spindle fans',
      'On-call fault troubleshooting across Pune and Pimpri-Chinchwad',
    ],
    image: MEDIA.cncMachining.src,
    imageAlt: MEDIA.cncMachining.alt,
  },
  {
    id: 'production-facilities',
    code: 'IND-05',
    name: 'Production Facilities',
    summary:
      'Continuous-shift plants and internal plant maintenance teams managing scheduled preventive upkeep and critical-spare planning.',
    equipmentFocus: 'Multi-shift machining lines and plant maintenance departments',
    supportNeeds: [
      'Critical spare identification by machine part number and BOM',
      'Scheduled preventive checks on drives, cabinet cooling, and axes',
      'Consolidated quotation support for recurring maintenance consumables',
    ],
    image: MEDIA.fanucControl.src,
    imageAlt: MEDIA.fanucControl.alt,
  },
  {
    id: 'engineering-workshops',
    code: 'IND-06',
    name: 'Engineering Workshops',
    summary:
      'Prototype labs, fabrication-machining units, and specialized engineering workshops maintaining versatile CNC and conventional-retrofitted equipment.',
    equipmentFocus: 'Compact VMCs, CNC mills, toolroom lathes, retrofitted panels',
    supportNeeds: [
      'Electrical control replacements, relays, and operator interface components',
      'Mechanical feed-axis repairs, ball screw servicing, and bearing kits',
      'Technical guidance on part identification for older machine models',
    ],
    image: MEDIA.machinistService.src,
    imageAlt: MEDIA.machinistService.alt,
  },
];
