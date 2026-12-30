export const sections = [
  { id: 'about', nav: 'About', title: 'About me' },
  { id: 'experience', nav: 'Experience', title: 'Experience' },
  { id: 'software', nav: 'Software', title: 'Software' },
  { id: 'hardware', nav: 'Hardware', title: 'Hardware' },
  { id: 'art', nav: 'Art', title: 'Art' },
  { id: 'photo', nav: 'Photo', title: 'Photo' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

interface Role {
  title: string;
  dates: string;
  detail?: string;
}

interface Employer {
  name: string;
  place: string;
  url?: string;
  roles: Role[];
}

export const experience: Employer[] = [
  {
    name: 'Accenture',
    place: 'Austin, Texas',
    roles: [
      { title: 'Senior Software Developer', dates: 'Nov 2023 – present' },
      { title: 'Technology Architecture Analyst', dates: 'Jun 2022 – Nov 2023' },
    ],
  },
  {
    name: 'Drone Cleaning Company',
    place: 'Austin, Texas',
    url: 'https://dronecleaningcompany.io/texas/',
    roles: [
      {
        title: 'Partner and Operations Lead, Texas',
        dates: 'Apr 2024 – present',
        detail: 'DCC cleans building exteriors with drones, without scaffolding or lifts.',
      },
    ],
  },
  {
    name: 'Securian Financial',
    place: '',
    roles: [
      {
        title: 'Engineering Analyst',
        dates: 'Jun 2021 – May 2022',
        detail: 'Workday, PeopleSoft, Control-M and SQL Server.',
      },
      {
        title: 'Application Developer',
        dates: 'May 2020 – May 2021',
        detail:
          'Workday HCM integrations, calculated fields and reports. XSLT transformations, Splunk alerts and dashboards, and batch scripts.',
      },
    ],
  },
  {
    name: 'Mayo Clinic',
    place: 'Rochester, Minnesota',
    roles: [
      {
        title: 'Endpoint Specialist and Enterprise IT Management',
        dates: 'May 2019 – Aug 2019',
        detail:
          'Network architecture management, JavaScript for testing new patient and employee forms, and programming medical hardware and software.',
      },
    ],
  },
];
