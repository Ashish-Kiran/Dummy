// Dummy team data.
// IMPORTANT: keep exactly ONE entry with role: 'lead' at index 0 —
// it renders as the single featured card up top.
// Everything after it renders in the grid below.

const team = [
    {
      id: 1,
      name: 'Aniket Anand',
      role: 'lead',
      title: 'ANARC President',
      img: 'https://picsum.photos/seed/team1/480/480',
      socials: { linkedin: '#', github: '#', instagram: '#' },
    },
    {
      id: 2,
      name: 'Kuppala Sarath Narendra',
      role: 'member',
      title: 'Vice President',
      img: 'https://picsum.photos/seed/team2/480/480',
      socials: { linkedin: '#', github: '#', instagram: '#' },
    },
    {
      id: 3,
      name: 'Manav Sengupta',
      role: 'member',
      title: 'Technical Lead',
      img: 'https://picsum.photos/seed/team3/480/480',
      socials: { linkedin: '#', github: '#', instagram: '#' },
    },
    {
      id: 4,
      name: 'Roushan Kumar',
      role: 'member',
      title: 'Design Lead',
      img: 'https://picsum.photos/seed/team4/480/480',
      socials: { linkedin: '#', github: '#', instagram: '#' },
    },
  ];
  
  export default team;