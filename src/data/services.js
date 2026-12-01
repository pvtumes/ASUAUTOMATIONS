import { MEDIA } from '../assets/media';

export const SERVICES_LIST = [
  {
    id: 'cnc-vmc-troubleshooting',
    code: 'SRV-01',
    title: 'CNC / VMC Machine Troubleshooting',
    shortDescription:
      'Systematic on-site fault diagnosis for CNC turning centers and vertical machining centers experiencing alarms, axis lockouts, or intermittent shutdowns.',
    detailedDescription:
      'Structured mechanical, electrical, and control-level diagnostics aimed at isolating root causes behind recurring machine alarms, axis positioning faults, ATC interruptions, and PLC interlock errors.',
    image: MEDIA.cncFacility.src,
    imageAlt: MEDIA.cncFacility.alt,
    typicalProblems: [
      'Unresolved axis following error, over-travel, or reference return failures',
      'Automatic Tool Changer (ATC) arm or magazine indexing sequence halts',
      'Intermittent machine power-down, emergency-stop loop faults, or PLC alarms',
      'Coolant, hydraulic, or pneumatic interlock malfunctions stopping cycle start',
    ],
    assessmentNote:
      'On-site inspection feasibility and repair scope are confirmed following initial technical assessment of machine make, controller type, and fault symptoms.',
  },
  {
    id: 'servo-motor-drive-repair',
    code: 'SRV-02',
    title: 'Servo Motor & Drive Repair Support',
    shortDescription:
      'Diagnostic evaluation, component-level drive repair support, encoder alignment checks, and replacement sourcing for AC servo axes.',
    detailedDescription:
      'Bench testing and repair support for servo drives, axis cards, and AC servo motors (Fanuc, Siemens, Mitsubishi, Yaskawa, Delta) showing over-current trips, DC bus faults, overheating, or encoder feedback loss.',
    image: MEDIA.products.fanucServoDrive.src,
    imageAlt: MEDIA.products.fanucServoDrive.alt,
    isStudioPhoto: true,
    typicalProblems: [
      'Servo drive over-current, ground fault, or DC link under/over-voltage alarms',
      'Encoder / pulse coder communication errors, erratic axis jitter, or drift',
      'Servo motor brake failure, bearing noise, or winding insulation degradation',
      'Damaged power/feedback connectors and oil-contaminated motor cables',
    ],
    assessmentNote:
      'Repairability depends on drive hardware condition, fault severity, and module availability assessed during bench inspection.',
  },
  {
    id: 'spindle-repair-maintenance',
    code: 'SRV-03',
    title: 'Spindle Motor, Drive & Mechanical Maintenance',
    shortDescription:
      'Spindle drive and motor testing, bearing replacement support, drawbar clamping checks, and spindle sensor diagnostics.',
    detailedDescription:
      'Targeted maintenance support for CNC/VMC spindle motors, spindle drives, spindle encoders, and mechanical spindle assemblies experiencing vibration, thermal rise, abnormal bearing noise, or tool-retention issues.',
    image: MEDIA.products.siemensSpindleMotor.src,
    imageAlt: MEDIA.products.siemensSpindleMotor.alt,
    isStudioPhoto: true,
    typicalProblems: [
      'Excessive spindle vibration, chatter marks on finish passes, or bearing whine',
      'Spindle drive overload trips or high housing temperature during sustained RPM',
      'Weak tool clamping force, drawbar sticking, or Belleville spring fatigue',
      'Spindle orientation sensor faults affecting rigid tapping and tool change',
    ],
    assessmentNote:
      'Spindle overhaul scope, balancing requirements, and bearing procurement timelines are determined after teardown and dimensional inspection.',
  },
  {
    id: 'controller-electrical-troubleshooting',
    code: 'SRV-04',
    title: 'Controller, HMI, Motherboard & Electrical Diagnostics',
    shortDescription:
      'Control cabinet diagnostics, HMI/LCD display & keypad replacement, motherboard/I/O card repair support, and power supply testing.',
    detailedDescription:
      'Electronics and electrical control support covering CNC operator panels, CRT-to-LCD display replacements, membrane keypads, CPU motherboards, I/O cards, power supply modules, and 24V DC cabinet wiring.',
    image: MEDIA.products.fanucIoCard.src,
    imageAlt: MEDIA.products.fanucIoCard.alt,
    isStudioPhoto: false,
    typicalProblems: [
      'Blank or dim CNC operator LCD / HMI screens and unresponsive membrane keypads',
      'CNC motherboard, axis card, or I/O card signal failures stopping machine boot',
      'Failed power supply modules (PSM / SMPS), tripping MCBs, or chattering contactors',
      'Memory battery loss alarms and broken shielded feedback/power harnesses',
    ],
    assessmentNote:
      'Service execution depends on board condition, availability of machine electrical schematics, and component assessment.',
  },
  {
    id: 'preventive-machine-maintenance',
    code: 'SRV-05',
    title: 'Preventive Machine Maintenance',
    shortDescription:
      'Scheduled inspection routines for lubrication circuits, cabinet cooling fans, backup batteries, way covers, and electrical health.',
    detailedDescription:
      'Planned maintenance checks designed to catch wear items early—replacing aging drive cooling fans and CNC backup batteries, clearing lubrication lines, and verifying electrical terminal health across Pune & PCMC workshops.',
    image: MEDIA.machinistService.src,
    imageAlt: MEDIA.machinistService.alt,
    typicalProblems: [
      'Blocked centralized lubrication lines causing premature guideway wear',
      'Failed drive cooling fans and clogged cabinet filters causing thermal trips',
      'Low CNC backup batteries risking parameter & zero-return position loss',
      'Torn telescopic way covers exposing ball screws to chips and coolant',
    ],
    assessmentNote:
      'Preventive checklists and visit schedules are structured based on machine count, operating shifts, and workshop requirements in Pune & PCMC.',
  },
];

export const SERVICE_POLICY_BANNER = {
  title: 'Assessment-Driven Technical Execution',
  description:
    'Service availability and turnaround depend on the actual technical capability, fault nature, spare-part lead times, and physical assessment of each job. We confirm feasibility clearly before proceeding with repair work.',
};
