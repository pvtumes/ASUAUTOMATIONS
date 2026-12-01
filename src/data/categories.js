import { MEDIA } from '../assets/media';

export const PRODUCT_CATEGORIES = [
  {
    id: 'servo-systems',
    code: 'CAT-01',
    name: 'Servo Motors and Drives',
    shortName: 'Servo Motors & Drives',
    description:
      'AC servo motors, single/multi-axis servo amplifier units, and drive modules across Fanuc, Siemens, Mitsubishi, and Yaskawa CNC systems.',
    image: MEDIA.products.fanucServoDrive.src,
    imageAlt: MEDIA.products.fanucServoDrive.alt,
    isStudioPhoto: true,
    typicalItems: ['AC Servo Motors', 'Servo Amplifier Units', 'SINAMICS S120 Drives', 'Axis Drive Modules'],
  },
  {
    id: 'cnc-controllers',
    code: 'CAT-02',
    name: 'CNC Controllers and Displays',
    shortName: 'CNC Controllers & Displays',
    description:
      'CNC LCD display panels, HMI touch screens, membrane keypads, operator keyboards, motherboards, and I/O control cards.',
    image: MEDIA.products.fanucLcd.src,
    imageAlt: MEDIA.products.fanucLcd.alt,
    isStudioPhoto: true,
    typicalItems: ['LCD Display Units', 'Industrial HMIs', 'Membrane Keypads', 'I/O & Axis Cards'],
  },
  {
    id: 'spindle-components',
    code: 'CAT-03',
    name: 'Spindle Motors and Components',
    shortName: 'Spindle Motors & Components',
    description:
      'AC spindle motors, integrated spindle units, spindle drive amplifiers, spindle sensors, and drawbar wear components.',
    image: MEDIA.products.siemensSpindleMotor.src,
    imageAlt: MEDIA.products.siemensSpindleMotor.alt,
    isStudioPhoto: true,
    typicalItems: ['Spindle Motors', 'Spindle Drives', 'Spindle Sensors', 'Cooling Blowers'],
  },
  {
    id: 'ball-screws-bearings',
    code: 'CAT-04',
    name: 'Ball Screws and Bearings',
    shortName: 'Ball Screws & Bearings',
    description:
      'Precision ground ball screw assemblies, angular contact spindle bearings, support bearing units, and linear guide blocks.',
    image: MEDIA.ballScrew.src,
    imageAlt: MEDIA.ballScrew.alt,
    isStudioPhoto: false,
    typicalItems: ['Axis Ball Screws', 'Angular Contact Bearings', 'Support Units', 'LM Guide Blocks'],
  },
  {
    id: 'electrical-sensors',
    code: 'CAT-05',
    name: 'Electrical Components and Sensors',
    shortName: 'Electrical & Sensors',
    description:
      'Industrial DC power supplies, rotary encoders, pulsecoders, sensor modules, shielded power/encoder cables, and drive connectors.',
    image: MEDIA.products.siemensPowerSupply.src,
    imageAlt: MEDIA.products.siemensPowerSupply.alt,
    isStudioPhoto: true,
    typicalItems: ['24V DC Power Supplies', 'Rotary Encoders', 'Encoder & Power Cables', 'Drive Connectors'],
  },
  {
    id: 'other-spares',
    code: 'CAT-06',
    name: 'Other CNC/VMC Machine Spares',
    shortName: 'Other CNC/VMC Spares',
    description:
      'Drive & cabinet cooling fans, 3V/6V CNC memory backup batteries, telescopic way covers, and lubrication/coolant spares.',
    image: MEDIA.products.fanucCoolingFan.src,
    imageAlt: MEDIA.products.fanucCoolingFan.alt,
    isStudioPhoto: true,
    typicalItems: ['Drive Cooling Fans', 'CNC Backup Batteries', 'Way Covers & Bellows', 'Lubrication Pumps'],
  },
];
