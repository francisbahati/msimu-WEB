export interface TeamMember {
  name: string
  role: string
  bio: string
  img: string
  certs: string[]
}

export const teamMembers: TeamMember[] = [
  {
    name: 'Michael Omotayo',
    role: 'Founder & Team Lead',
    bio: '8+ years in enterprise software. Previously led technology at BIC Nigeria. MSc Economics, University of Arusha.',
    img: '/mike.jpg',
    certs: ['PMP', 'AWS Arch', 'TOGAF'],
  },
  {
    name: 'Busayo Famutimi',
    role: 'Co-Founder & Chief Technology Officer',
    bio: 'Distributed systems specialist and former Principal Engineer at Interswitch. Leads our architecture guild. PhD candidate, Covenant University.',
    img: '/busayo.jpg',
    certs: ['GCP Pro', 'CKA', 'CKAD'],
  },
  {
    name: 'Clive Akporube',
    role: 'Head of Cybersecurity',
    bio: 'Certified ethical hacker and former CISO of a leading Nigerian IT institution. Leads our security practice and compliance advisory.',
    img: '/clive.png',
    certs: ['CISSP', 'CEH', 'CISM'],
  },
  {
    name: 'Fidelis Chidi',
    role: 'Head of Strategy & Advisory',
    bio: 'SyteMap consultant. Specialises in digital transformation for Technology driven institutions.',
    img: '/fidelis.png',
    certs: [],
  },
]