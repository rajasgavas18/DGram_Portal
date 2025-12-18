
export enum UserRole {
  RESIDENT = 'resident',
  ADMIN = 'admin',
  SARPANCH = 'sarpanch'
}

export interface Notice {
  id: string;
  title: string;
  category: string;
  date: string;
  content: string;
  status: 'published' | 'draft' | 'archived';
  pdfUrl?: string;
}

export interface Complaint {
  id: string;
  villagerName: string;
  category: string;
  description: string;
  date: string;
  status: 'pending' | 'in-progress' | 'resolved';
  remarks?: string;
}

export interface Scheme {
  id: string;
  name: string;
  department: string;
  benefits: string;
  eligibility: string[];
  status: 'active' | 'inactive';
  requiredDocs?: string[];
}

export interface ServiceApplication {
  id: string;
  serviceName: string;
  applicantName: string;
  date: string;
  status: 'pending' | 'processing' | 'approved' | 'rejected' | 'payment_pending';
  amount?: number;
}

export interface DevelopmentProject {
  id: string;
  name: string;
  category: 'Infrastructure' | 'Water' | 'Education' | 'Energy' | 'Health';
  budget: string;
  startDate: string;
  endDate: string;
  status: 'Ongoing' | 'Completed' | 'Proposed';
  progress: number;
  description: string;
  beforeImage: string;
  afterImage?: string;
  expenditure?: {
    labor: number;
    material: number;
    logistics: number;
    other: number;
  };
}

export interface Villager {
  id: string;
  name: string;
  aadhaar: string;
  ward: number;
  contact: string;
  status: 'verified' | 'pending';
}

export interface TouristPlace {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  location: string;
  timings: string;
  history?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Festival' | 'Development' | 'Temple' | 'Event';
  imageUrl: string;
  date: string;
}

export interface PublicDocument {
  id: string;
  title: string;
  type: 'Form' | 'Notice' | 'Circular';
  date: string;
  fileSize: string;
  content?: string; // Base64 data for viewing
}

export interface VillageInfo {
  history: string;
  population: string;
  literacy: string;
  households: string;
  area: string;
  mapCoordinates: string;
}

export interface PanchayatMember {
  id: string;
  name: string;
  roleKey: string;
  role: string;
  imageUrl: string;
  contact?: string;
  wardNumber?: number;
}
