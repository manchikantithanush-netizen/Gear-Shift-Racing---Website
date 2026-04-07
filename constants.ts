import { TeamMember, TechSpec } from './types';

// team memebers data - all the ppl on our team
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Vihaan Prasad',
    role: 'Team Manager',
    description: 'Leading strategic operations and ensuring team cohesion across all departments.',
    funFact: 'If im not back in 5 min then just wait longer',
    image: '/3.jpeg'
  },
  {
    id: '2',
    name: 'Prateek Ahuja',
    role: 'Manufacturing Engineer',
    description: 'Overseeing CNC machining and material testing for optimal structural integrity.',
    funFact: "Every story has a happy ending, if your not happy it's not the end",
    image: '/5.jpeg'
  },
  {
    id: '3',
    name: 'Naitik Mhatre',
    role: 'Graphics Designer',
    description: 'Crafting the visual identity, livery design, and brand aesthetics of the team.',
    funFact: "It's a basic truth of the human condition, that everybody lies. The only variable is about what",
    image: '/4.jpeg'
  },
  {
    id: '4',
    name: 'Joshan',
    role: 'Sponsorship & Marketing',
    description: "Managing partner relations and driving the team's commercial outreach.",
    funFact: "Here for the vibes",
    image: '/2.jpeg'
  },
  {
    id: '5',
    name: 'Vihaan Galchar',
    role: 'Design Engineer',
    description: 'Lead CAD aerodynamicist focusing on drag reduction and airflow efficiency.',
    funFact: "It's about the journey not the destination",
    image: '/6.jpeg'
  },
  {
    id: '6',
    name: 'Thanush Manchikanti',
    role: 'Lead Programming & Financial',
    description: 'Making the websites and overseeing finances.',
    funFact: "Software is like entropy, It is difficult to grasp, weighs nothing, and obeys the second law of thermodynamics, i.e, it always increases",
    image: '/7.jpeg'
  },
];

// techincal specs for the car
export const TECH_SPECS: TechSpec[] = [
  {
    label: 'Drag Coefficient',
    value: '0.12 Cd',
    detail: 'Optimized via Ansys Fluent'
  },
  {
    label: 'Material',
    value: 'Balsa Composite',
    detail: 'High-density precision-milled'
  },
  {
    label: 'Software',
    value: 'CAD / CFD',
    detail: 'Advanced Simulation Suite'
  }
];