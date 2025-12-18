
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { 
  UserRole, Notice, Complaint, Scheme, ServiceApplication, 
  DevelopmentProject, Villager, TouristPlace, GalleryItem, 
  PublicDocument, VillageInfo 
} from './types';
import { Language } from './i18n';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AdminDashboard from './pages/AdminDashboard';
import ComplaintsPage from './pages/ComplaintsPage';
import SchemesPage from './pages/SchemesPage';
import NoticesPage from './pages/NoticesPage';
import TourismPage from './pages/TourismPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import PublicNoticesPage from './pages/PublicNoticesPage';
import ServicesPage from './pages/ServicesPage';
import DevelopmentWorksPage from './pages/DevelopmentWorksPage';
import VillagersPage from './pages/VillagersPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';
import AdminTourismPage from './pages/AdminTourismPage';
import AdminGalleryPage from './pages/AdminGalleryPage';
import AdminDocumentsPage from './pages/AdminDocumentsPage';
import AdminVillageInfoPage from './pages/AdminVillageInfoPage';
import AdminApplicationsPage from './pages/AdminApplicationsPage';
import AdminProjectsPage from './pages/AdminProjectsPage';
import ChatBot from './components/ChatBot';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<Language>('English');
  const [isAdminSidebarOpen, setIsAdminSidebarOpen] = useState(false);

  // Village Info State
  const [villageInfo, setVillageInfo] = useState<VillageInfo>({
    history: 'Rampur has been a beacon of resilience and culture for over 130 years. Founded near the banks of the sacred river, it began as a small agricultural settlement known for its fertile soil and communal harmony. The village played a humble yet significant role during the national independence movement.',
    population: '4,250',
    literacy: '78%',
    households: '840',
    area: '1,200 Acres',
    mapCoordinates: '18.5204° N, 73.8567° E'
  });

  // System Activity Logs
  const [logs, setLogs] = useState<{id: string, action: string, detail: string, time: string}[]>([
    { id: '1', action: 'System Init', detail: 'Portal services started successfully', time: '1h ago' },
  ]);

  const addLog = (action: string, detail: string) => {
    setLogs([{ id: Date.now().toString(), action, detail, time: 'Just now' }, ...logs.slice(0, 9)]);
  };

  // State Collections
  const [villagers, setVillagers] = useState<Villager[]>([
    { id: 'V-001', name: 'Ramesh Patel', aadhaar: 'xxxx-xxxx-1234', ward: 1, contact: '9876543210', status: 'verified' },
    { id: 'V-002', name: 'Sunita Devi', aadhaar: 'xxxx-xxxx-5678', ward: 2, contact: '8877665544', status: 'verified' },
    { id: 'V-003', name: 'Vijay Kumar', aadhaar: 'xxxx-xxxx-9012', ward: 3, contact: '7766554433', status: 'pending' },
  ]);

  const [complaints, setComplaints] = useState<Complaint[]>([
    { id: 'CMP-001', villagerName: 'Ramesh Patel', category: 'Water Supply', description: 'Pipeline leak near Ward 3 main gate.', date: '2023-10-24', status: 'pending' },
    { id: 'CMP-002', villagerName: 'Sunita Devi', category: 'Electricity', description: 'Street lights not working in Market area.', date: '2023-10-23', status: 'in-progress' },
    { id: 'CMP-003', villagerName: 'Vijay Kumar', category: 'Roads', description: 'Pothole repair needed on North Road.', date: '2023-10-22', status: 'resolved' },
  ]);

  const [applications, setApplications] = useState<ServiceApplication[]>([
    { id: 'APP-101', serviceName: 'Birth Certificate', applicantName: 'Suresh Raina', date: '2024-05-10', status: 'pending' },
    { id: 'APP-102', serviceName: 'Property Tax', applicantName: 'Amit Shah', date: '2024-05-11', status: 'approved', amount: 450 },
  ]);

  const [schemes, setSchemes] = useState<Scheme[]>([
    { id: 'S-1', name: 'Pradhan Mantri Awas Yojana', department: 'Housing', benefits: '₹1.2L Subsidy', eligibility: ['BPL Card', 'No Pucca House'], status: 'active' },
    { id: 'S-2', name: 'PM Kisan Samman Nidhi', department: 'Agriculture', benefits: '₹6,000 / yr', eligibility: ['Land Owner', 'Small Farmer'], status: 'active' },
  ]);

  const [notices, setNotices] = useState<Notice[]>([
    { id: 'N-1', title: 'Gram Sabha Oct Meeting', category: 'Admin', date: '2023-10-24', content: 'Meeting scheduled at Panchayat Bhawan.', status: 'published' },
  ]);

  const [touristPlaces, setTouristPlaces] = useState<TouristPlace[]>([
    {
      id: '1',
      name: 'Ancient Shiva Temple',
      category: 'religious',
      description: 'Built in the 12th century, this architectural marvel features intricate stone carvings.',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
      location: 'Main Market Road, Ward 4',
      timings: '5:00 AM - 8:00 PM'
    }
  ]);

  const [gallery, setGallery] = useState<GalleryItem[]>([
    { id: 'g1', title: 'Dussehra Festival 2023', category: 'Festival', date: '2023-10-24', imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80' },
  ]);

  const [documents, setDocuments] = useState<PublicDocument[]>([
    { id: 'd1', title: 'Birth Certificate Application', type: 'Form', date: '2024-01-01', fileSize: '240 KB' },
  ]);

  const [projects, setProjects] = useState<DevelopmentProject[]>([
    {
      id: 'P-001',
      name: 'Rampur Solar Street Lighting',
      category: 'Energy',
      budget: '₹4.5 Lakhs',
      startDate: '2024-01-10',
      endDate: '2024-06-15',
      status: 'Ongoing',
      progress: 65,
      description: 'Installation of 50 energy-efficient solar street lights.',
      beforeImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
      expenditure: { labor: 150000, material: 250000, logistics: 30000, other: 20000 }
    }
  ]);

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  // Global CRUD Handlers
  const handleAddComplaint = (cmp: any) => {
    setComplaints([{ ...cmp, id: `CMP-${Date.now()}`, date: new Date().toLocaleDateString(), status: 'pending' }, ...complaints]);
    addLog('New Complaint', `By ${cmp.villagerName}`);
  };

  const updateComplaintStatus = (id: string, status: Complaint['status'], remarks?: string) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status, remarks: remarks || c.remarks } : c));
    addLog('Complaint Updated', `ID: ${id} set to ${status}`);
  };

  const addApplication = (app: any) => {
    setApplications([{ ...app, id: `APP-${Date.now()}`, date: new Date().toLocaleDateString(), status: 'pending' }, ...applications]);
    addLog('Service Request', `${app.serviceName}`);
  };

  const updateApplicationStatus = (id: string, status: ServiceApplication['status']) => {
    setApplications(applications.map(a => a.id === id ? { ...a, status } : a));
    addLog('Service Status', `ID: ${id} is now ${status}`);
  };
  
  const addScheme = (s: Scheme) => { setSchemes([s, ...schemes]); addLog('Scheme Added', s.name); };
  const deleteScheme = (id: string) => { setSchemes(schemes.filter(s => s.id !== id)); addLog('Scheme Removed', id); };
  const updateScheme = (s: Scheme) => { setSchemes(schemes.map(item => item.id === s.id ? s : item)); addLog('Scheme Updated', s.name); };

  const addNotice = (n: Notice) => { setNotices([n, ...notices]); addLog('Notice Posted', n.title); };
  const updateNotice = (n: Notice) => { setNotices(notices.map(item => item.id === n.id ? n : item)); addLog('Notice Updated', n.title); };
  const deleteNotice = (id: string) => { setNotices(notices.filter(n => n.id !== id)); addLog('Notice Deleted', id); };

  const addTouristPlace = (p: TouristPlace) => { setTouristPlaces([p, ...touristPlaces]); addLog('Site Added', p.name); };
  const updateTouristPlace = (p: TouristPlace) => { setTouristPlaces(touristPlaces.map(item => item.id === p.id ? p : item)); addLog('Site Updated', p.name); };
  const deleteTouristPlace = (id: string) => { setTouristPlaces(touristPlaces.filter(p => p.id !== id)); addLog('Site Deleted', id); };
  
  const addGalleryItem = (g: GalleryItem) => { setGallery([g, ...gallery]); addLog('Gallery Update', g.title); };
  const deleteGalleryItem = (id: string) => { setGallery(gallery.filter(g => g.id !== id)); };

  const addDocument = (d: PublicDocument) => { setDocuments([d, ...documents]); addLog('Doc Published', d.title); };
  const deleteDocument = (id: string) => { setDocuments(documents.filter(doc => doc.id !== id)); };

  const addVillager = (v: Villager) => { setVillagers([v, ...villagers]); addLog('Villager Added', v.name); };
  const updateVillager = (v: Villager) => { setVillagers(villagers.map(item => item.id === v.id ? v : item)); addLog('Villager Updated', v.name); };

  const addProject = (p: DevelopmentProject) => { setProjects([p, ...projects]); addLog('Project Added', p.name); };
  const updateProject = (p: DevelopmentProject) => { setProjects(projects.map(item => item.id === p.id ? p : item)); addLog('Project Updated', p.name); };
  const deleteProject = (id: string) => { setProjects(projects.filter(p => p.id !== id)); addLog('Project Removed', id); };

  const handleVillageInfoUpdate = (info: VillageInfo) => { setVillageInfo(info); addLog('Profile Updated', 'Village details changed'); };

  const handleLogin = (role: UserRole, id: string) => { 
    setUserRole(role); 
    setCurrentUserId(id);
    addLog('Session Start', `${role}: ${id}`); 
  };
  const handleLogout = () => { 
    setUserRole(null); 
    setCurrentUserId(null);
    setIsAdminSidebarOpen(false); 
    addLog('Session End', 'Logged out'); 
  };

  // Helper to determine if the user is an official
  const isOfficial = userRole === UserRole.ADMIN || userRole === UserRole.SARPANCH;

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        {/* Only show Navbar and Sidebar if logged in */}
        {userRole ? (
          <>
            <Navbar 
              userRole={userRole} 
              onLogout={handleLogout} 
              isDarkMode={isDarkMode} 
              toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
              language={language}
              setLanguage={(l: string) => setLanguage(l as Language)}
              toggleAdminSidebar={() => setIsAdminSidebarOpen(!isAdminSidebarOpen)}
            />
            
            <div className="flex flex-1 overflow-hidden relative">
              {isOfficial && (
                <Sidebar 
                  userRole={userRole} 
                  isOpen={isAdminSidebarOpen} 
                  onClose={() => setIsAdminSidebarOpen(false)} 
                />
              )}
              
              <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark transition-colors">
                <Routes>
                  <Route path="/" element={<HomePage addComplaint={handleAddComplaint} language={language} />} />
                  <Route path="/about" element={<AboutPage language={language} info={villageInfo} />} />
                  <Route path="/development" element={<DevelopmentWorksPage language={language} projects={projects} />} />
                  <Route path="/tourism" element={<TourismPage />} />
                  <Route path="/services" element={<ServicesPage language={language} userRole={userRole} addApplication={addApplication} />} />
                  <Route path="/notices" element={<PublicNoticesPage notices={notices} />} />
                  <Route path="/profile" element={<ProfilePage userId={currentUserId || ''} onUpdateId={(newId) => setCurrentUserId(newId)} />} />
                  
                  {/* Admin Protected Routes */}
                  {isOfficial && (
                    <>
                      <Route path="/admin" element={<AdminDashboard complaints={complaints} schemes={schemes} applications={applications} notices={notices} logs={logs} />} />
                      <Route path="/admin/applications" element={<AdminApplicationsPage applications={applications} updateStatus={updateApplicationStatus} />} />
                      <Route path="/admin/complaints" element={<ComplaintsPage complaints={complaints} updateStatus={updateComplaintStatus} />} />
                      <Route path="/admin/projects" element={<AdminProjectsPage projects={projects} addProject={addProject} updateProject={updateProject} deleteProject={deleteProject} />} />
                      <Route path="/admin/schemes" element={<SchemesPage schemes={schemes} addScheme={addScheme} deleteScheme={deleteScheme} updateScheme={updateScheme} />} />
                      <Route path="/admin/notices" element={<NoticesPage notices={notices} addNotice={addNotice} deleteNotice={deleteNotice} updateNotice={updateNotice} />} />
                      <Route path="/admin/villagers" element={<VillagersPage villagers={villagers} addVillager={addVillager} updateVillager={updateVillager} />} />
                      <Route path="/admin/tourism" element={<AdminTourismPage places={touristPlaces} addPlace={addTouristPlace} deletePlace={deleteTouristPlace} updatePlace={updateTouristPlace} />} />
                      <Route path="/admin/gallery" element={<AdminGalleryPage gallery={gallery} addItem={addGalleryItem} deleteItem={deleteGalleryItem} />} />
                      <Route path="/admin/documents" element={<AdminDocumentsPage documents={documents} addDoc={addDocument} deleteDoc={deleteDocument} />} />
                      <Route path="/admin/village-info" element={<AdminVillageInfoPage info={villageInfo} setInfo={handleVillageInfoUpdate} />} />
                      <Route path="/admin/settings" element={<SettingsPage language={language} />} />
                    </>
                  )}
                  {/* Redirect any other logged-in routes to Home */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
            {!isOfficial ? <Footer /> : null}
            <ChatBot language={language} />
          </>
        ) : (
          /* Authentication Gateway: Only Login and Signup available */
          <main className="flex-1 bg-background-light dark:bg-background-dark">
            <Routes>
              <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
              <Route path="/signup" element={<SignupPage />} />
              {/* Force redirect all unauthenticated users to Login */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>
        )}
      </div>
    </HashRouter>
  );
};

export default App;
