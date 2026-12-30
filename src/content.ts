import type { ImageMetadata } from 'astro';
import allocate from './assets/allocate.jpg';
import picklebracket from './assets/picklebracket.webp';
import robot from './assets/tars-robot.jpg';

export const sections = [
  { id: 'about', nav: 'About', title: 'about me' },
  { id: 'experience', nav: 'Experience', title: 'experience' },
  { id: 'software', nav: 'Software', title: 'software' },
  { id: 'hardware', nav: 'Hardware', title: 'hardware' },
  { id: 'art', nav: 'Art', title: 'art' },
  { id: 'photo', nav: 'Photo', title: 'photo' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

export const technologies = [
  'JavaScript',
  'Python',
  'C',
  'SQL Server',
  'Workday',
  'PeopleSoft',
  'Splunk',
  'XSLT',
  'Raspberry Pi',
];

interface Role {
  title: string;
  dates: string;
  details?: string[];
}

interface Employer {
  name: string;
  place?: string;
  url?: string;
  /** Work that spans every role at this employer. Shown once, above the roles. */
  summary?: string;
  roles: Role[];
}

export const experience: Employer[] = [
  {
    name: 'Accenture',
    place: 'Austin, Texas',
    summary: 'PeopleSoft development',
    roles: [
      { title: 'Senior Software Developer', dates: 'Nov 2023 - present' },
      { title: 'Technology Architecture Analyst', dates: 'Jun 2022 - Nov 2023' },
    ],
  },
  {
    name: 'Drone Cleaning Company',
    place: 'Austin, Texas',
    url: 'https://dronecleaningcompany.io/texas/',
    roles: [
      {
        title: 'Partner and Operations Lead, Texas',
        dates: 'Apr 2024 - present',
        details: [
          'Managing and operating the Texas client relationships',
          'Global software lead',
          'DCC cleans building exteriors with drones, without scaffolding or lifts',
        ],
      },
    ],
  },
  {
    name: 'Securian Financial',
    place: 'St. Paul, Minnesota',
    roles: [
      {
        title: 'Engineering Analyst',
        dates: 'Jun 2021 - May 2022',
        details: ['Workday, PeopleSoft, Control-M and SQL Server'],
      },
      {
        title: 'Application Developer',
        dates: 'May 2020 - May 2021',
        details: [
          'Workday HCM integrations, calculated fields and reports',
          'XSLT transformations, Splunk alerts and dashboards, and batch scripts',
        ],
      },
    ],
  },
  {
    name: 'Mayo Clinic',
    place: 'Rochester, Minnesota',
    roles: [
      {
        title: 'Endpoint Specialist and Enterprise IT Management',
        dates: 'May 2019 - Aug 2019',
        details: [
          'Network architecture management',
          'JavaScript for testing new patient and employee forms',
          'Programming medical hardware and software',
        ],
      },
    ],
  },
];

interface Screenshot {
  src: ImageMetadata;
  alt: string;
}

interface SoftwareProject {
  title: string;
  description: string;
  /** Small line at the bottom of the card. */
  note: string;
  url?: string;
  /** Projects with a spotlight also get a slide in the carousel. */
  spotlight?: { image: Screenshot; caption: string };
}

export const software: SoftwareProject[] = [
  {
    title: 'PickleBracket',
    description:
      'Runs a pickleball tournament in the browser. It splits teams into pools, assigns courts and byes, ranks the standings, and seeds the playoff bracket. Helpers can join with a code and enter scores from their own court.',
    note: 'Free for brackets of up to 8. Pool play is on a paid plan.',
    url: 'https://picklebracket.app/',
    spotlight: {
      image: {
        src: picklebracket,
        alt: 'A playoff bracket in PickleBracket, with quarterfinal scores entered',
      },
      caption: 'Pickleball tournaments, from pool play to the final',
    },
  },
  {
    title: 'Allocate',
    description:
      'Splits expenses for trips, roommates and dinners. Log who paid, split it equally or by exact amounts, and it works out the fewest payments that settle the group. Each group picks its own currency.',
    note: 'Free, on iPhone and the web.',
    url: 'https://www.joinallocate.com/',
    spotlight: {
      image: {
        src: allocate,
        alt: 'Allocate in a web browser, listing eight groups and the balance in each',
      },
      caption: 'Shared expenses, settled in the fewest payments',
    },
  },
  {
    title: 'myhouse',
    description:
      'A private web app for home. It sits behind a sign-in, so there is no link or screenshot here.',
    note: 'Private',
  },
];

interface HardwareProject {
  title: string;
  description: string[];
  note: string;
  link: { label: string; url: string };
  image: Screenshot;
}

export const hardware: HardwareProject[] = [
  {
    title: 'Optical Tracking and Recognition for Stage Robotics',
    description: [
      'Theater crews move props and platforms by hand or with pulleys. This prototype, called TARS, tests whether a robot could do it by sight. Its camera recognizes colored objects, and each color is an instruction: start, stop, turn left, turn right.',
      'It reads several markers at once and acts on them. Following a moving object and avoiding collisions were left as future work.',
      'Written with Sam Shanks, PhD, for the University of Minnesota Duluth Undergraduate Research Opportunities Program, 2019.',
    ],
    note: 'Raspberry Pi 3 B+, Pixy2 camera, Cytron motor driver, C and Python',
    link: {
      label: 'Full paper',
      url: 'https://conservancy.umn.edu/items/dd0118c4-1282-4e44-90fd-f25911852167',
    },
    image: {
      src: robot,
      alt: 'A small two-wheeled robot on a wooden table, with a circuit board, a camera and a battery pack on a clear chassis',
    },
  },
];
