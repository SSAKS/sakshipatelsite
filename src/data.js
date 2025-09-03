// Centralized data (projects, certifications, experience, education, about)
export const siteMeta = {
  name: 'Sakshi Patel',
  title: 'Software Developer | Cloud & Database Specialist | Full-Stack Engineer',
  location: 'Toronto, Canada',
  email: 'sakshi@example.com',
  linkedin: 'https://www.linkedin.com/in/sakshi-patel-98628a283/',
  github: 'https://github.com/yourusername'
}

export const aboutText = `"The future belongs to those who learn more skills and combine them in creative ways." — Robert Greene

As a postgraduate in Computer Software and Database Development from Loyalist College, Toronto, and a graduate in Computer Applications from GLS University, I build innovative, reliable, and scalable software solutions. My academic journey gave me a strong foundation in programming languages, distributed systems, and database architectures, complemented by hands-on projects.

I enjoy designing full-stack platforms, implementing secure cloud systems, and improving performance. My projects include an E-Auction Website and an Advanced Legal Documentation Tool, where I used modern frameworks, cloud platforms, and secure coding practices.

I believe in continuous learning, resilience, and turning ideas into impactful applications.`

export const skills = {
  languages: ['JavaScript', 'Java', 'Python', 'C', 'C++', 'PHP'],
  web: ['HTML5', 'CSS3', 'Tailwind CSS', 'React'],
  backend: ['Node.js', 'Express.js', 'PHP'],
  db: ['MongoDB', 'MySQL', 'Oracle'],
  cloud: ['AWS', 'GCP', 'Docker'],
  tools: ['Git', 'Tableau', 'VS Code'],
}

export const projects = [
  {
    title: 'E-Auction Website',
    desc: 'An online bidding platform with secure transactions and real-time bidding flows. Built with PHP, MySQL, and JavaScript.',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    link: '',
    img: 'https://source.unsplash.com/800x600/?auction,website'
  },
  {
    title: 'Advanced Legal Documentation Tool',
    desc: 'A legal document generation and analysis tool that integrates cloud storage and secure authentication.',
    tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
    link: '',
    img: 'https://source.unsplash.com/800x600/?legal,document'
  }
]

export const certifications = [
  { name: 'Data Engineering on AWS - Foundations', issuer: 'Amazon Web Services (AWS)', year: '2025' },
  { name: 'Certified in Software Development', issuer: 'Microsoft', year: '2024' },
  { name: 'Introduction to Cyber Security', issuer: 'Cisco Networking Academy', year: '2024' },
  { name: 'Certified PHP Developer', issuer: 'TOPS Technologies', year: '2021' },
]

export const experience = [
  {
    role: 'Fulfillment Center Associate',
    company: 'Amazon',
    location: 'Canada',
    date: 'Aug 2023 - Present',
    bullets: [
      'Maintained 99% order accuracy through meticulous scanning and packing.',
      'Operated barcode scanners and automated sorting systems to manage inventories.',
      'Implemented process improvements to reduce fulfillment times and increase efficiency.',
      'Collaborated with cross-functional teams to meet shipment targets and ensure safety compliance.'
    ]
  }
]

export const education = [
  {
    degree: 'Postgraduate Degree, Computer Software & Database Development',
    school: 'Loyalist College, Toronto',
    date: 'May 2023 - Dec 2024',
    details: 'Hands-on experience with cloud computing, database admin, cybersecurity, and full-stack development. Technologies: AWS, GCP, SQL, MongoDB, Java, Python, React, Node.js.'
  },
  {
    degree: "Bachelor's in Computer Applications (BCA)",
    school: 'GLS University',
    date: 'Jun 2019 - Apr 2021',
    details: 'Studied programming, DBMS, networking, and built web apps using Python, Java, SQL, and PHP.'
  }
]