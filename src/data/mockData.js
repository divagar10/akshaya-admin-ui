// Students
export const mockStudents = [
  {
    id: "1",
    fullName: "Rahul Sharma",
    college: "IIT Delhi",
    department: "Computer Science",
    email: "rahul@example.com",
    phone: "+91 9876543210",
    skills: "Web Development, AI/ML",
    status: "Active",
  },
  {
    id: "2",
    fullName: "Priya Patel",
    college: "NIT Trichy",
    department: "Electronics",
    email: "priya@example.com",
    phone: "+91 9876543211",
    skills: "IoT, Embedded Systems",
    status: "Active",
  },
  {
    id: "3",
    fullName: "Amit Kumar",
    college: "BITS Pilani",
    department: "Mechanical Engineering",
    email: "amit@example.com",
    phone: "+91 9876543212",
    skills: "CAD, Robotics",
    status: "Pending",
  },
];

// Women Entrepreneurs
export const mockWomen = [
  {
    id: "1",
    fullName: "Anjali Desai",
    email: "anjali@example.com",
    phone: "+91 9876543220",
    maritalStatus: "Married",
    category: "Entrepreneur",
    diversity: "SC",
    businessIdea: "Sustainable Fashion",
    status: "Active",
  },
  {
    id: "2",
    fullName: "Meera Singh",
    email: "meera@example.com",
    phone: "+91 9876543221",
    maritalStatus: "Unmarried",
    category: "Student",
    diversity: "General",
    status: "Active",
  },
  {
    id: "3",
    fullName: "Kavita Reddy",
    email: "kavita@example.com",
    phone: "+91 9876543222",
    maritalStatus: "Married",
    category: "Entrepreneur",
    diversity: "OBC",
    businessIdea: "Organic Food Products",
    status: "Pending",
  },
];

// Professors/Mentors
export const mockProfessors = [
  {
    id: "1",
    fullName: "Dr. Rajesh Verma",
    designation: "Professor",
    institution: "IIT Bombay",
    email: "rajesh@example.com",
    phone: "+91 9876543230",
    expertise: "Artificial Intelligence",
    yearsOfExperience: 15,
    status: "Active",
  },
  {
    id: "2",
    fullName: "Dr. Sunita Iyer",
    designation: "Associate Professor",
    institution: "Anna University",
    email: "sunita@example.com",
    phone: "+91 9876543231",
    expertise: "Biotechnology",
    yearsOfExperience: 10,
    status: "Active",
  },
];

// Colleges/Institutions
export const mockColleges = [
  {
    id: "1",
    institutionName: "IIT Delhi",
    location: "New Delhi",
    type: "Government",
    primaryContact: "Dean Innovation",
    email: "innovation@iitd.ac.in",
    phone: "+91 11 26591234",
    departments: "CSE, EE, ME, CE",
    status: "Active",
  },
  {
    id: "2",
    institutionName: "BITS Pilani",
    location: "Pilani, Rajasthan",
    type: "Private",
    primaryContact: "Director Entrepreneurship",
    email: "entrepreneurship@bits-pilani.ac.in",
    phone: "+91 1596 242210",
    departments: "CSE, EEE, ME, Chemical",
    status: "Active",
  },
];

// Companies/Industry Partners
export const mockCompanies = [
  {
    id: "1",
    companyName: "TCS",
    industry: "IT Services",
    partnershipType: "Mentor",
    primaryContact: "HR Manager",
    email: "partnerships@tcs.com",
    phone: "+91 22 67780000",
    status: "Active",
  },
  {
    id: "2",
    companyName: "Infosys Foundation",
    industry: "Corporate Social Responsibility",
    partnershipType: "CSR",
    primaryContact: "CSR Head",
    email: "csr@infosys.com",
    phone: "+91 80 28520261",
    status: "Active",
  },
];

// Individuals/Entrepreneurs
export const mockIndividuals = [
  {
    id: "1",
    fullName: "Vikram Malhotra",
    email: "vikram@example.com",
    phone: "+91 9876543240",
    profession: "Software Developer",
    expertise: "Fintech",
    businessIdea: "Digital Payment Solution for Rural Areas",
    status: "Active",
  },
  {
    id: "2",
    fullName: "Neha Gupta",
    email: "neha@example.com",
    phone: "+91 9876543241",
    profession: "Marketing Professional",
    expertise: "E-commerce",
    businessIdea: "Handcraft Marketplace",
    status: "Pending",
  },
];

// Schemes
export const mockSchemes = [
  {
    id: "1",
    schemeName: "Startup India Seed Fund",
    type: "Central",
    eligibility: ["Student", "Women", "Individual"],
    domain: "All Sectors",
    ministry: "DPIIT",
    fundingAmount: "₹20 Lakhs",
    deadline: "2025-12-31",
    description: "Financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization.",
    applicationLink: "https://seedfund.startupindia.gov.in/",
    status: "Active",
  },
  {
    id: "2",
    schemeName: "Stand-Up India",
    type: "Central",
    eligibility: ["Women"],
    domain: "All Sectors",
    ministry: "Ministry of Finance",
    fundingAmount: "₹10 Lakhs - ₹1 Crore",
    deadline: "2025-06-30",
    description: "Facilitate bank loans between ₹10 lakh and ₹1 Crore to at least one SC or ST borrower and at least one woman borrower per bank branch.",
    applicationLink: "https://www.standupmitra.in/",
    status: "Active",
  },
  {
    id: "3",
    schemeName: "Atal Innovation Mission",
    type: "Central",
    eligibility: ["Student", "College"],
    domain: "Innovation",
    ministry: "NITI Aayog",
    fundingAmount: "₹50 Lakhs",
    deadline: "2025-09-15",
    description: "Promoting innovation and entrepreneurship across the country through Atal Tinkering Labs and Incubators.",
    applicationLink: "https://aim.gov.in/",
    status: "Active",
  },
];

// Scheme Applications
export const mockSchemeApplications = [
  {
    id: "1",
    schemeId: "1",
    schemeName: "Startup India Seed Fund",
    applicantName: "Rahul Sharma",
    applicantType: "Student",
    applicationDate: "2025-09-15",
    status: "Approved",
    fundingUtilized: "₹15 Lakhs",
  },
  {
    id: "2",
    schemeId: "2",
    schemeName: "Stand-Up India",
    applicantName: "Anjali Desai",
    applicantType: "Women",
    applicationDate: "2025-10-01",
    status: "Pending",
  },
  {
    id: "3",
    schemeId: "3",
    schemeName: "Atal Innovation Mission",
    applicantName: "IIT Delhi",
    applicantType: "College",
    applicationDate: "2025-08-20",
    status: "Approved",
    fundingUtilized: "₹50 Lakhs",
  },
];

// Events & Hackathons
export const mockEvents = [
  {
    id: "1",
    eventName: "Smart India Hackathon 2025",
    theme: "Innovation for Digital India",
    date: "2025-11-15",
    mode: "Hybrid",
    registrations: 1250,
    status: "Upcoming",
    jury: "Dr. Rajesh Verma, Industry Experts",
    mentors: "TCS Mentors, Infosys Team",
  },
  {
    id: "2",
    eventName: "Women Entrepreneur Summit",
    theme: "Empowering Women in Business",
    date: "2025-10-28",
    mode: "Offline",
    registrations: 450,
    status: "Live",
  },
  {
    id: "3",
    eventName: "AI/ML Workshop Series",
    theme: "Artificial Intelligence for All",
    date: "2025-09-20",
    mode: "Online",
    registrations: 890,
    status: "Completed",
    winners: "Team Alpha, Team Beta, Team Gamma",
    awards: "Cash Prize ₹1 Lakh",
  },
];

// Incubation Centers
export const mockIncubationCenters = [
  {
    id: "1",
    centerName: "IIT Delhi Innovation Hub",
    domainFocus: "Technology, AI/ML",
    capacity: 50,
    location: "New Delhi",
    primaryContact: "Dr. Innovation",
    email: "innovation@iitd.ac.in",
    phone: "+91 11 26591000",
    mappedStartups: 35,
    status: "Active",
  },
  {
    id: "2",
    centerName: "BITS TBI",
    domainFocus: "IoT, Electronics",
    capacity: 30,
    location: "Pilani",
    primaryContact: "TBI Director",
    email: "tbi@bits-pilani.ac.in",
    phone: "+91 1596 242000",
    mappedStartups: 22,
    status: "Active",
  },
];

// Startups
export const mockStartups = [
  {
    id: "1",
    startupName: "AgriTech Solutions",
    centerId: "1",
    centerName: "IIT Delhi Innovation Hub",
    domain: "Agriculture Technology",
    teamLead: "Rahul Sharma",
    fundingReceived: "₹25 Lakhs",
    stage: "Development",
    status: "Active",
  },
  {
    id: "2",
    startupName: "EcoFashion",
    centerId: "1",
    centerName: "IIT Delhi Innovation Hub",
    domain: "Sustainable Fashion",
    teamLead: "Anjali Desai",
    fundingReceived: "₹15 Lakhs",
    stage: "Launch",
    status: "Active",
  },
  {
    id: "3",
    startupName: "SmartHome India",
    centerId: "2",
    centerName: "BITS TBI",
    domain: "IoT",
    teamLead: "Priya Patel",
    fundingReceived: "₹30 Lakhs",
    stage: "Growth",
    status: "Active",
  },
];

// MoUs
export const mockMoUs = [
  {
    id: "1",
    partnerName: "Stanford University",
    country: "USA",
    dateSigned: "2024-06-15",
    areaOfFocus: "Research Collaboration, Student Exchange",
    document: "stanford_mou_2024.pdf",
    status: "Active",
  },
  {
    id: "2",
    partnerName: "National University of Singapore",
    country: "Singapore",
    dateSigned: "2024-09-01",
    areaOfFocus: "Innovation, Technology Transfer",
    document: "nus_mou_2024.pdf",
    status: "Active",
  },
];

// Partner Directory
export const mockPartners = [
  {
    id: "1",
    universityName: "MIT",
    country: "USA",
    partnershipType: "Research & Innovation",
    primaryContact: "International Office",
    email: "intl@mit.edu",
    status: "Active",
  },
  {
    id: "2",
    universityName: "University of Cambridge",
    country: "UK",
    partnershipType: "Faculty Exchange",
    primaryContact: "Exchange Coordinator",
    email: "exchange@cam.ac.uk",
    status: "Active",
  },
];

// Exchange Programs
export const mockExchangePrograms = [
  {
    id: "1",
    programName: "Stanford-India Innovation Program",
    partnerUniversity: "Stanford University",
    type: "Student Exchange",
    duration: "6 months",
    participants: 15,
    startDate: "2025-01-10",
    status: "Upcoming",
  },
  {
    id: "2",
    programName: "Cambridge Research Fellowship",
    partnerUniversity: "University of Cambridge",
    type: "Research",
    duration: "1 year",
    participants: 5,
    startDate: "2024-09-01",
    status: "Ongoing",
  },
];
