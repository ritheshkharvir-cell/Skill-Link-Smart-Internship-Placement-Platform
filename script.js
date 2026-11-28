// Mock Data
const mockStudents = [
    {
        id: 's1',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@university.edu',
        gpa: 3.8,
        skills: ['React', 'TypeScript', 'Node.js', 'Python'],
        resume: 'resume_sarah_johnson.pdf',
        phone: '+1 234-567-8901',
        degree: 'Computer Science',
        year: 4,
        department: 'Engineering'
    },
    {
        id: 's2',
        name: 'Michael Chen',
        email: 'michael.chen@university.edu',
        gpa: 3.9,
        skills: ['Java', 'Spring Boot', 'AWS', 'Docker'],
        resume: 'resume_michael_chen.pdf',
        phone: '+1 234-567-8902',
        degree: 'Software Engineering',
        year: 4,
        department: 'Engineering'
    },
    {
        id: 's3',
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@university.edu',
        gpa: 3.7,
        skills: ['Data Analysis', 'Python', 'SQL', 'Tableau'],
        resume: 'resume_emily_rodriguez.pdf',
        phone: '+1 234-567-8903',
        degree: 'Data Science',
        year: 3,
        department: 'Engineering'
    },
    {
        id: 's4',
        name: 'David Kim',
        email: 'david.kim@university.edu',
        gpa: 3.6,
        skills: ['JavaScript', 'React', 'MongoDB', 'Express'],
        resume: 'resume_david_kim.pdf',
        phone: '+1 234-567-8904',
        degree: 'Computer Science',
        year: 4,
        department: 'Engineering'
    },
    {
        id: 's5',
        name: 'Priya Patel',
        email: 'priya.patel@university.edu',
        gpa: 3.85,
        skills: ['Machine Learning', 'Python', 'TensorFlow', 'PyTorch'],
        resume: 'resume_priya_patel.pdf',
        phone: '+1 234-567-8905',
        degree: 'Artificial Intelligence',
        year: 4,
        department: 'Engineering'
    },
    {
        id: 's6',
        name: 'James Wilson',
        email: 'james.wilson@university.edu',
        gpa: 3.5,
        skills: ['C++', 'Embedded Systems', 'IoT', 'Arduino'],
        resume: 'resume_james_wilson.pdf',
        phone: '+1 234-567-8906',
        degree: 'Electrical Engineering',
        year: 3,
        department: 'Engineering'
    }
];

const mockCompanies = [
    {
        id: 'c1',
        name: 'TechCorp Inc',
        email: 'hr@techcorp.com',
        industry: 'Technology',
        website: 'www.techcorp.com'
    },
    {
        id: 'c2',
        name: 'DataSystems Ltd',
        email: 'recruitment@datasystems.com',
        industry: 'Software',
        website: 'www.datasystems.com'
    },
    {
        id: 'c3',
        name: 'InnovateLabs',
        email: 'careers@innovatelabs.com',
        industry: 'AI/ML',
        website: 'www.innovatelabs.com'
    }
];

const mockJobs = [
    {
        id: 'j1',
        companyId: 'c1',
        companyName: 'TechCorp Inc',
        title: 'Software Engineer - Frontend',
        description: 'Join our dynamic team to build cutting-edge web applications using modern technologies.',
        location: 'San Francisco, CA',
        salary: '$95,000 - $120,000',
        requirements: ['React', 'TypeScript', 'REST APIs', 'Git'],
        postedDate: '2024-12-01',
        type: 'Full-time'
    },
    {
        id: 'j2',
        companyId: 'c1',
        companyName: 'TechCorp Inc',
        title: 'Backend Developer',
        description: 'Design and develop scalable backend services and APIs for our enterprise platform.',
        location: 'San Francisco, CA',
        salary: '$100,000 - $130,000',
        requirements: ['Java', 'Spring Boot', 'Microservices', 'AWS'],
        postedDate: '2024-12-03',
        type: 'Full-time'
    },
    {
        id: 'j3',
        companyId: 'c2',
        companyName: 'DataSystems Ltd',
        title: 'Data Analyst',
        description: 'Analyze complex datasets and provide insights to drive business decisions.',
        location: 'New York, NY',
        salary: '$80,000 - $100,000',
        requirements: ['SQL', 'Python', 'Data Visualization', 'Statistics'],
        postedDate: '2024-11-28',
        type: 'Full-time'
    },
    {
        id: 'j4',
        companyId: 'c2',
        companyName: 'DataSystems Ltd',
        title: 'Full Stack Developer',
        description: 'Build end-to-end features for our cloud-based data management platform.',
        location: 'Remote',
        salary: '$90,000 - $115,000',
        requirements: ['React', 'Node.js', 'MongoDB', 'Docker'],
        postedDate: '2024-12-05',
        type: 'Full-time'
    },
    {
        id: 'j5',
        companyId: 'c3',
        companyName: 'InnovateLabs',
        title: 'Machine Learning Engineer',
        description: 'Develop and deploy ML models to solve real-world problems at scale.',
        location: 'Boston, MA',
        salary: '$110,000 - $140,000',
        requirements: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning'],
        postedDate: '2024-12-07',
        type: 'Full-time'
    },
    {
        id: 'j6',
        companyId: 'c3',
        companyName: 'InnovateLabs',
        title: 'AI Research Intern',
        description: 'Participate in cutting-edge AI research projects under mentorship of senior researchers.',
        location: 'Boston, MA',
        salary: '$30/hour',
        requirements: ['Python', 'Machine Learning', 'Research Experience'],
        postedDate: '2024-12-10',
        type: 'Internship'
    }
];

const mockApplications = [
    { id: 'a1', studentId: 's1', jobId: 'j1', status: 'Shortlisted', appliedDate: '2024-12-08' },
    { id: 'a2', studentId: 's1', jobId: 'j4', status: 'Applied', appliedDate: '2024-12-10' },
    { id: 'a3', studentId: 's2', jobId: 'j2', status: 'Offered', appliedDate: '2024-12-06' },
    { id: 'a4', studentId: 's2', jobId: 'j5', status: 'Applied', appliedDate: '2024-12-11' },
    { id: 'a5', studentId: 's3', jobId: 'j3', status: 'Shortlisted', appliedDate: '2024-12-05' },
    { id: 'a6', studentId: 's4', jobId: 'j1', status: 'Applied', appliedDate: '2024-12-09' },
    { id: 'a7', studentId: 's4', jobId: 'j4', status: 'Shortlisted', appliedDate: '2024-12-07' },
    { id: 'a8', studentId: 's5', jobId: 'j5', status: 'Offered', appliedDate: '2024-12-08' },
    { id: 'a9', studentId: 's5', jobId: 'j6', status: 'Applied', appliedDate: '2024-12-11' }
];

// Application State
let state = {
    currentUser: null,
    selectedRole: null,
    activeTab: 'profile',
    studentData: { ...mockStudents[0] },
    jobs: [...mockJobs],
    applications: [...mockApplications],
    students: [...mockStudents],
    selectedJob: null,
    selectedStudent: null,
    selectedApplication: null,
    searchQuery: '',
    filters: {}
};

// Icons (using SVG paths)
const icons = {
    graduationCap: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>',
    users: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    building: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><path d="M9 22v-4h6v4"></path><path d="M8 6h.01"></path><path d="M16 6h.01"></path><path d="M12 6h.01"></path><path d="M12 10h.01"></path><path d="M12 14h.01"></path><path d="M16 10h.01"></path><path d="M16 14h.01"></path><path d="M8 10h.01"></path><path d="M8 14h.01"></path></svg>',
    user: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    briefcase: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
    fileText: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',
    trendingUp: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>',
    logOut: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 0-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>',
    edit: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
    save: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>',
    x: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    plus: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    search: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>',
    filter: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>',
    mapPin: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    dollarSign: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
    calendar: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
    clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    checkCircle: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
    award: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>',
    xCircle: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
    eye: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    download: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
    trash: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>'
};

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function getGPAClass(gpa) {
    if (gpa >= 3.7) return 'high';
    if (gpa >= 3.3) return 'medium';
    return 'low';
}

// Render Functions
function render() {
    const app = document.getElementById('app');
    
    if (!state.currentUser) {
        app.innerHTML = renderLoginPage();
        attachLoginEventListeners();
    } else if (state.currentUser.role === 'student') {
        app.innerHTML = renderStudentDashboard();
        attachStudentEventListeners();
    } else if (state.currentUser.role === 'admin') {
        app.innerHTML = renderAdminDashboard();
        attachAdminEventListeners();
    } else if (state.currentUser.role === 'company') {
        app.innerHTML = renderCompanyDashboard();
        attachCompanyEventListeners();
    }
}

function renderLoginPage() {
    if (!state.selectedRole) {
        return `
            <div class="login-container">
                <div class="login-content">
                    <div class="login-header">
                        <h1>Campus Placement Platform</h1>
                        <p>One Platform, Total Control</p>
                    </div>
                    <div class="role-grid">
                        <button class="role-card blue" data-role="student">
                            <div class="role-icon blue">${icons.graduationCap}</div>
                            <h3>Student Login</h3>
                            <p>Access your profile and apply to jobs</p>
                        </button>
                        <button class="role-card purple" data-role="admin">
                            <div class="role-icon purple">${icons.users}</div>
                            <h3>Placement Cell</h3>
                            <p>Manage students and placements</p>
                        </button>
                        <button class="role-card green" data-role="company">
                            <div class="role-icon green">${icons.building}</div>
                            <h3>Company Portal</h3>
                            <p>Post jobs and review applicants</p>
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        const roleInfo = {
            student: { title: 'Student Login', icon: icons.graduationCap, color: 'blue' },
            admin: { title: 'Placement Cell', icon: icons.users, color: 'purple' },
            company: { title: 'Company Portal', icon: icons.building, color: 'green' }
        }[state.selectedRole];
        
        return `
            <div class="login-container">
                <div class="login-content">
                    <div class="login-form-container">
                        <button class="back-button" id="backButton">← Back to role selection</button>
                        <div class="login-form-header">
                            <div class="role-icon ${roleInfo.color}">${roleInfo.icon}</div>
                            <h2>${roleInfo.title}</h2>
                        </div>
                        <form id="loginForm">
                            <div class="form-group">
                                <label>Email</label>
                                <input type="email" id="emailInput" placeholder="Enter your email" required>
                            </div>
                            <div class="form-group">
                                <label>Password</label>
                                <input type="password" id="passwordInput" placeholder="Enter your password" required>
                            </div>
                            <button type="submit" class="btn-primary">Sign In</button>
                        </form>
                        <p class="demo-note">Demo: Use any email/password to login</p>
                    </div>
                </div>
            </div>
        `;
    }
}

function renderStudentDashboard() {
    return `
        <div class="dashboard">
            <header class="dashboard-header">
                <div class="header-content">
                    <div class="header-info">
                        <h1>Student Portal</h1>
                        <p>Welcome back, ${state.currentUser.name}</p>
                    </div>
                    <button class="btn-logout" id="logoutButton">
                        ${icons.logOut}
                        Logout
                    </button>
                </div>
            </header>
            <nav class="dashboard-nav">
                <div class="nav-content">
                    <div class="nav-tabs">
                        <button class="nav-tab ${state.activeTab === 'profile' ? 'active' : ''}" data-tab="profile">
                            ${icons.user}
                            My Profile
                        </button>
                        <button class="nav-tab ${state.activeTab === 'jobs' ? 'active' : ''}" data-tab="jobs">
                            ${icons.briefcase}
                            Job Board
                        </button>
                        <button class="nav-tab ${state.activeTab === 'applications' ? 'active' : ''}" data-tab="applications">
                            ${icons.fileText}
                            My Applications
                        </button>
                    </div>
                </div>
            </nav>
            <main class="dashboard-main" id="dashboardContent">
                ${renderStudentContent()}
            </main>
        </div>
    `;
}

function renderStudentContent() {
    switch (state.activeTab) {
        case 'profile':
            return renderStudentProfile();
        case 'jobs':
            return renderJobBoard();
        case 'applications':
            return renderMyApplications();
        default:
            return '';
    }
}

function renderStudentProfile() {
    const student = state.studentData;
    const isEditing = state.isEditingProfile || false;
    
    return `
        <div style="max-width: 64rem; margin: 0 auto;">
            <div class="card">
                <div class="profile-header">
                    <div class="profile-header-content">
                        <div class="profile-info">
                            <h2>${student.name}</h2>
                            <p>${student.email}</p>
                            <p>${student.degree} • Year ${student.year}</p>
                        </div>
                        ${!isEditing ? `
                            <button class="btn-edit" id="editProfileButton">
                                ${icons.edit}
                                Edit Profile
                            </button>
                        ` : `
                            <div style="display: flex; gap: 0.5rem;">
                                <button class="btn-edit" id="saveProfileButton">
                                    ${icons.save}
                                    Save
                                </button>
                                <button class="btn-edit" id="cancelEditButton">
                                    ${icons.x}
                                    Cancel
                                </button>
                            </div>
                        `}
                    </div>
                </div>
                <div class="profile-body">
                    <div class="section">
                        <div class="grid-2">
                            <div class="field-group">
                                <label>Phone Number</label>
                                ${isEditing ? `
                                    <input type="tel" id="phoneInput" value="${student.phone}" class="form-group input">
                                ` : `
                                    <p class="field-value">${student.phone}</p>
                                `}
                            </div>
                            <div class="field-group">
                                <label>Department</label>
                                ${isEditing ? `
                                    <input type="text" id="departmentInput" value="${student.department}" class="form-group input">
                                ` : `
                                    <p class="field-value">${student.department}</p>
                                `}
                            </div>
                            <div class="field-group">
                                <label>GPA</label>
                                ${isEditing ? `
                                    <input type="number" step="0.01" min="0" max="4" id="gpaInput" value="${student.gpa}" class="form-group input">
                                ` : `
                                    <p class="field-value">${student.gpa.toFixed(2)} / 4.0</p>
                                `}
                            </div>
                            <div class="field-group">
                                <label>Resume</label>
                                <p class="field-value">${student.resume}</p>
                                ${isEditing ? '<button class="btn-primary mt-2">Upload New Resume</button>' : ''}
                            </div>
                        </div>
                    </div>
                    <div class="section">
                        <label>Skills</label>
                        <div class="skills-container">
                            ${student.skills.map(skill => `
                                <span class="skill-tag">
                                    ${skill}
                                    ${isEditing ? `<button class="skill-remove" data-skill="${skill}">${icons.x}</button>` : ''}
                                </span>
                            `).join('')}
                            ${isEditing ? `
                                <div class="skill-input-group">
                                    <input type="text" id="newSkillInput" placeholder="Add skill" class="skill-input">
                                    <button class="btn-add" id="addSkillButton">${icons.plus}</button>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderJobBoard() {
    const filteredJobs = state.jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                            job.companyName.toLowerCase().includes(state.searchQuery.toLowerCase());
        const matchesFilter = !state.filters.jobType || state.filters.jobType === 'all' || job.type === state.filters.jobType;
        return matchesSearch && matchesFilter;
    });
    
    return `
        <div class="job-board-grid">
            <div class="job-list">
                <div class="search-bar">
                    <div class="search-input-wrapper">
                        <span class="search-icon">${icons.search}</span>
                        <input type="text" class="search-input" id="jobSearchInput" placeholder="Search jobs by title, company..." value="${state.searchQuery}">
                    </div>
                    <select class="filter-select" id="jobTypeFilter">
                        <option value="all">All Types</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Internship">Internship</option>
                    </select>
                </div>
                <div class="space-y-4">
                    ${filteredJobs.map(job => renderJobCard(job)).join('')}
                </div>
            </div>
            <div class="job-details-sidebar">
                ${state.selectedJob ? renderJobDetails(state.selectedJob) : renderEmptyJobDetails()}
            </div>
        </div>
    `;
}

function renderJobCard(job) {
    const isSelected = state.selectedJob && state.selectedJob.id === job.id;
    return `
        <div class="job-card ${isSelected ? 'selected' : ''}" data-job-id="${job.id}">
            <div class="job-card-header">
                <div class="job-title">
                    <h3>${job.title}</h3>
                    <p class="company-name">${job.companyName}</p>
                </div>
                <span class="job-type">${job.type}</span>
            </div>
            <div class="job-meta">
                <div class="job-meta-item">${icons.mapPin} ${job.location}</div>
                <div class="job-meta-item">${icons.dollarSign} ${job.salary}</div>
                <div class="job-meta-item">${icons.calendar} Posted ${formatDate(job.postedDate)}</div>
            </div>
            <p class="job-description">${job.description}</p>
            <div class="job-requirements">
                ${job.requirements.slice(0, 3).map(req => `<span class="requirement-tag">${req}</span>`).join('')}
                ${job.requirements.length > 3 ? `<span class="requirement-tag">+${job.requirements.length - 3} more</span>` : ''}
            </div>
        </div>
    `;
}

function renderJobDetails(job) {
    const hasApplied = state.applications.some(app => 
        app.studentId === state.currentUser.id && app.jobId === job.id
    );
    
    return `
        <div class="card card-padding">
            <div class="job-details-content">
                <h3>${job.title}</h3>
                <p class="company-name">${job.companyName}</p>
                <div class="detail-section">
                    <div class="detail-item">
                        ${icons.mapPin}
                        <div>
                            <p class="detail-label">Location</p>
                            <p class="detail-value">${job.location}</p>
                        </div>
                    </div>
                    <div class="detail-item">
                        ${icons.dollarSign}
                        <div>
                            <p class="detail-label">Salary</p>
                            <p class="detail-value">${job.salary}</p>
                        </div>
                    </div>
                    <div class="detail-item">
                        ${icons.briefcase}
                        <div>
                            <p class="detail-label">Type</p>
                            <p class="detail-value">${job.type}</p>
                        </div>
                    </div>
                </div>
                <div class="detail-section">
                    <h4>Description</h4>
                    <p class="detail-value">${job.description}</p>
                </div>
                <div class="detail-section">
                    <h4>Requirements</h4>
                    <ul class="requirements-list">
                        ${job.requirements.map(req => `
                            <li><span class="bullet"></span>${req}</li>
                        `).join('')}
                    </ul>
                </div>
                <button class="btn-apply" id="applyButton" ${hasApplied ? 'disabled' : ''}>
                    ${hasApplied ? 'Already Applied' : 'Apply Now'}
                </button>
            </div>
        </div>
    `;
}

function renderEmptyJobDetails() {
    return `
        <div class="card card-padding">
            <div class="job-details-empty">
                ${icons.briefcase}
                <p>Select a job to view details</p>
            </div>
        </div>
    `;
}

function renderMyApplications() {
    const userApplications = state.applications
        .filter(app => app.studentId === state.currentUser.id)
        .map(app => ({
            ...app,
            job: state.jobs.find(j => j.id === app.jobId)
        }))
        .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    
    const statusCounts = {
        Applied: userApplications.filter(a => a.status === 'Applied').length,
        Shortlisted: userApplications.filter(a => a.status === 'Shortlisted').length,
        Offered: userApplications.filter(a => a.status === 'Offered').length
    };
    
    return `
        <div class="space-y-6">
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-header">
                        <p class="stat-label">Applied</p>
                        ${icons.clock}
                    </div>
                    <p class="stat-value">${statusCounts.Applied}</p>
                </div>
                <div class="stat-card">
                    <div class="stat-header">
                        <p class="stat-label">Shortlisted</p>
                        ${icons.checkCircle}
                    </div>
                    <p class="stat-value">${statusCounts.Shortlisted}</p>
                </div>
                <div class="stat-card">
                    <div class="stat-header">
                        <p class="stat-label">Offered</p>
                        ${icons.award}
                    </div>
                    <p class="stat-value">${statusCounts.Offered}</p>
                </div>
                <div class="stat-card">
                    <div class="stat-header">
                        <p class="stat-label">Total Applied</p>
                    </div>
                    <p class="stat-value">${userApplications.length}</p>
                </div>
            </div>
            <div class="card card-padding">
                <h3 class="mb-6">Application Status Tracker</h3>
                ${userApplications.length === 0 ? `
                    <div class="empty-state">
                        ${icons.clock}
                        <p>No applications yet</p>
                        <p class="sub">Start applying to jobs to see your application status here</p>
                    </div>
                ` : `
                    <div class="space-y-4">
                        ${userApplications.map(app => renderApplicationCard(app)).join('')}
                    </div>
                `}
            </div>
        </div>
    `;
}

function renderApplicationCard(app) {
    if (!app.job) return '';
    
    const statusClass = app.status.toLowerCase().replace(' ', '-');
    
    return `
        <div class="application-card">
            <div class="application-header">
                <div class="application-info">
                    <h4>${app.job.title}</h4>
                    <p class="company-name">${app.job.companyName}</p>
                    <p style="color: #6b7280; margin-top: 0.5rem;">Applied on ${formatDate(app.appliedDate)}</p>
                </div>
                <span class="status-badge ${statusClass}">
                    ${app.status === 'Applied' ? icons.clock : ''}
                    ${app.status === 'Shortlisted' ? icons.checkCircle : ''}
                    ${app.status === 'Offered' ? icons.award : ''}
                    ${app.status === 'Rejected' ? icons.xCircle : ''}
                    ${app.status}
                </span>
            </div>
            <div class="status-timeline">
                <div class="timeline-step ${app.status === 'Applied' || app.status === 'Shortlisted' || app.status === 'Offered' ? 'active' : ''}">
                    <div class="timeline-circle">1</div>
                    <span>Applied</span>
                </div>
                <div class="timeline-line"></div>
                <div class="timeline-step ${app.status === 'Shortlisted' || app.status === 'Offered' ? 'active shortlisted' : ''}">
                    <div class="timeline-circle">2</div>
                    <span>Shortlisted</span>
                </div>
                <div class="timeline-line"></div>
                <div class="timeline-step ${app.status === 'Offered' ? 'active offered' : ''}">
                    <div class="timeline-circle">3</div>
                    <span>Offered</span>
                </div>
            </div>
        </div>
    `;
}

function renderAdminDashboard() {
    return `
        <div class="dashboard">
            <header class="dashboard-header">
                <div class="header-content">
                    <div class="header-info">
                        <h1>Placement Cell Dashboard</h1>
                        <p>Admin Control Panel</p>
                    </div>
                    <button class="btn-logout" id="logoutButton">
                        ${icons.logOut}
                        Logout
                    </button>
                </div>
            </header>
            <nav class="dashboard-nav">
                <div class="nav-content">
                    <div class="nav-tabs">
                        <button class="nav-tab purple-theme ${state.activeTab === 'students' ? 'active' : ''}" data-tab="students">
                            ${icons.users}
                            Student Management
                        </button>
                        <button class="nav-tab purple-theme ${state.activeTab === 'stats' ? 'active' : ''}" data-tab="stats">
                            ${icons.trendingUp}
                            Placement Statistics
                        </button>
                        <button class="nav-tab purple-theme ${state.activeTab === 'reports' ? 'active' : ''}" data-tab="reports">
                            ${icons.fileText}
                            Reports
                        </button>
                    </div>
                </div>
            </nav>
            <main class="dashboard-main" id="dashboardContent">
                ${renderAdminContent()}
            </main>
        </div>
    `;
}

function renderAdminContent() {
    switch (state.activeTab) {
        case 'students':
            return renderStudentManagement();
        case 'stats':
            return renderPlacementStats();
        case 'reports':
            return renderReports();
        default:
            return '';
    }
}

function renderStudentManagement() {
    let filteredStudents = state.students.filter(student => {
        const matchesSearch = !state.searchQuery || 
            student.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
            student.email.toLowerCase().includes(state.searchQuery.toLowerCase());
        return matchesSearch;
    });
    
    return `
        <div class="space-y-6">
            <div class="card card-padding">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    ${icons.filter}
                    <h3>Filter Students</h3>
                </div>
                <div class="search-bar">
                    <div class="search-input-wrapper">
                        <span class="search-icon">${icons.search}</span>
                        <input type="text" class="search-input" id="studentSearchInput" placeholder="Search students..." value="${state.searchQuery}">
                    </div>
                </div>
                <div style="display: flex; align-items: center; justify-between; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #e5e7eb;">
                    <p style="color: #4b5563;">Showing ${filteredStudents.length} of ${state.students.length} students</p>
                    <button class="btn-purple btn-icon">
                        ${icons.download}
                        Export Data
                    </button>
                </div>
            </div>
            <div class="card">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Department</th>
                                <th>Year</th>
                                <th>GPA</th>
                                <th>Skills</th>
                                <th>Applications</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${filteredStudents.map(student => {
                                const applications = state.applications.filter(app => app.studentId === student.id);
                                return `
                                    <tr>
                                        <td>
                                            <div>
                                                <p style="color: #1f2937; font-weight: 600;">${student.name}</p>
                                                <p style="color: #6b7280;">${student.email}</p>
                                            </div>
                                        </td>
                                        <td>${student.department}</td>
                                        <td>${student.year}</td>
                                        <td>
                                            <span class="gpa-badge ${getGPAClass(student.gpa)}">
                                                ${student.gpa.toFixed(2)}
                                            </span>
                                        </td>
                                        <td>
                                            <div style="display: flex; flex-wrap: wrap; gap: 0.25rem;">
                                                ${student.skills.slice(0, 2).map(skill => 
                                                    `<span class="requirement-tag">${skill}</span>`
                                                ).join('')}
                                                ${student.skills.length > 2 ? `<span style="color: #6b7280;">+${student.skills.length - 2}</span>` : ''}
                                            </div>
                                        </td>
                                        <td>${applications.length}</td>
                                        <td>
                                            <button class="btn-view" data-student-id="${student.id}">
                                                ${icons.eye}
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        ${state.selectedStudent ? renderStudentModal(state.selectedStudent) : ''}
    `;
}

function renderStudentModal(student) {
    const applications = state.applications
        .filter(app => app.studentId === student.id)
        .map(app => ({
            ...app,
            job: state.jobs.find(j => j.id === app.jobId)
        }));
    
    return `
        <div class="modal-overlay" id="studentModal">
            <div class="modal">
                <div class="modal-header">
                    <h3>Student Details</h3>
                    <button class="btn-close" id="closeModalButton">${icons.x}</button>
                </div>
                <div class="modal-body space-y-6">
                    <div>
                        <h4 class="mb-4">${student.name}</h4>
                        <div class="grid-2">
                            <div>
                                <p class="detail-label">Email</p>
                                <p class="detail-value">${student.email}</p>
                            </div>
                            <div>
                                <p class="detail-label">Phone</p>
                                <p class="detail-value">${student.phone}</p>
                            </div>
                            <div>
                                <p class="detail-label">Department</p>
                                <p class="detail-value">${student.department}</p>
                            </div>
                            <div>
                                <p class="detail-label">Year</p>
                                <p class="detail-value">Year ${student.year}</p>
                            </div>
                            <div>
                                <p class="detail-label">Degree</p>
                                <p class="detail-value">${student.degree}</p>
                            </div>
                            <div>
                                <p class="detail-label">GPA</p>
                                <p class="detail-value">${student.gpa.toFixed(2)} / 4.0</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 class="mb-3">Skills</h4>
                        <div class="skills-container">
                            ${student.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                    </div>
                    <div>
                        <h4 class="mb-3">Applications</h4>
                        <div class="space-y-3">
                            ${applications.map(app => `
                                <div style="padding: 1rem; background: #f9fafb; border-radius: 0.5rem;">
                                    <div style="display: flex; align-items: start; justify-between;">
                                        <div>
                                            <p style="color: #1f2937; font-weight: 600;">${app.job?.title || 'Unknown'}</p>
                                            <p style="color: #4b5563;">${app.job?.companyName || 'Unknown'}</p>
                                        </div>
                                        <span class="status-badge ${app.status.toLowerCase()}">${app.status}</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <button class="btn-purple btn-icon" style="width: 100%;">
                        ${icons.download}
                        Download Resume
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderPlacementStats() {
    const totalStudents = state.students.length;
    const totalJobs = state.jobs.length;
    const placedStudents = new Set(
        state.applications.filter(app => app.status === 'Offered').map(app => app.studentId)
    ).size;
    const placementRate = ((placedStudents / totalStudents) * 100).toFixed(1);
    
    const statusCounts = {
        Applied: state.applications.filter(a => a.status === 'Applied').length,
        Shortlisted: state.applications.filter(a => a.status === 'Shortlisted').length,
        Offered: state.applications.filter(a => a.status === 'Offered').length
    };
    
    return `
        <div class="space-y-6">
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon purple">${icons.users}</div>
                    <p class="stat-label">Total Students</p>
                    <p class="stat-value">${totalStudents}</p>
                </div>
                <div class="stat-card">
                    <div class="stat-icon blue">${icons.briefcase}</div>
                    <p class="stat-label">Active Jobs</p>
                    <p class="stat-value">${totalJobs}</p>
                </div>
                <div class="stat-card">
                    <div class="stat-icon green">${icons.award}</div>
                    <p class="stat-label">Students Placed</p>
                    <p class="stat-value">${placedStudents}</p>
                </div>
                <div class="stat-card">
                    <div class="stat-icon yellow">${icons.trendingUp}</div>
                    <p class="stat-label">Placement Rate</p>
                    <p class="stat-value">${placementRate}%</p>
                </div>
            </div>
            <div class="card card-padding">
                <h3 class="mb-6">Application Status Overview</h3>
                <div class="stats-grid">
                    <div style="text-align: center; padding: 1rem; background: #eff6ff; border-radius: 0.5rem;">
                        <p style="font-size: 1.875rem; font-weight: 700; color: #1e3a8a;">${statusCounts.Applied}</p>
                        <p style="color: #3b82f6; margin-top: 0.25rem;">Applied</p>
                    </div>
                    <div style="text-align: center; padding: 1rem; background: #fef3c7; border-radius: 0.5rem;">
                        <p style="font-size: 1.875rem; font-weight: 700; color: #92400e;">${statusCounts.Shortlisted}</p>
                        <p style="color: #eab308; margin-top: 0.25rem;">Shortlisted</p>
                    </div>
                    <div style="text-align: center; padding: 1rem; background: #dcfce7; border-radius: 0.5rem;">
                        <p style="font-size: 1.875rem; font-weight: 700; color: #166534;">${statusCounts.Offered}</p>
                        <p style="color: #22c55e; margin-top: 0.25rem;">Offered</p>
                    </div>
                </div>
            </div>
            <div class="card card-padding">
                <h3 class="mb-6">Company-wise Recruitment</h3>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Company</th>
                                <th>Jobs Posted</th>
                                <th>Applications</th>
                                <th>Offers Made</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${mockCompanies.map(company => {
                                const companyJobs = state.jobs.filter(j => j.companyId === company.id);
                                const companyApps = state.applications.filter(app => 
                                    companyJobs.some(j => j.id === app.jobId)
                                );
                                const offers = companyApps.filter(app => app.status === 'Offered').length;
                                return `
                                    <tr>
                                        <td>${company.name}</td>
                                        <td>${companyJobs.length}</td>
                                        <td>${companyApps.length}</td>
                                        <td><span class="gpa-badge high">${offers}</span></td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderReports() {
    return `
        <div class="space-y-6">
            <div class="card card-padding">
                <h3 class="mb-6">Generate Reports</h3>
                <div class="space-y-6">
                    <div>
                        <label class="mb-3" style="display: block; color: #374151; font-weight: 500;">Report Type</label>
                        <div class="grid-2">
                            ${[
                                { id: 'placement', title: 'Placement Report', desc: 'Overall placement statistics and trends' },
                                { id: 'student', title: 'Student Report', desc: 'Individual student performance and applications' },
                                { id: 'company', title: 'Company Report', desc: 'Company recruitment activities and offers' },
                                { id: 'application', title: 'Application Report', desc: 'Application status and timeline data' }
                            ].map(type => `
                                <button class="card" style="padding: 1rem; text-align: left; cursor: pointer; border: 2px solid #e5e7eb;">
                                    <p style="color: #1f2937; font-weight: 600; margin-bottom: 0.25rem;">${type.title}</p>
                                    <p style="color: #4b5563;">${type.desc}</p>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                    <button class="btn-purple btn-icon" style="width: 100%;">
                        ${icons.fileText}
                        Generate Report
                    </button>
                </div>
            </div>
            <div class="card card-padding">
                <h3 class="mb-6">Recent Reports</h3>
                <div class="space-y-3">
                    ${[
                        { name: 'Placement Report - December 2024', date: '2024-12-10', size: '2.4 MB' },
                        { name: 'Student Performance Report - Q4', date: '2024-12-05', size: '1.8 MB' },
                        { name: 'Company Recruitment Activity', date: '2024-12-01', size: '1.2 MB' }
                    ].map(report => `
                        <div style="display: flex; align-items: center; justify-between; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 0.5rem;">
                            <div style="display: flex; align-items: center; gap: 1rem;">
                                <div class="stat-icon purple">${icons.fileText}</div>
                                <div>
                                    <p style="color: #1f2937; font-weight: 600;">${report.name}</p>
                                    <p style="color: #6b7280; margin-top: 0.25rem;">${formatDate(report.date)} • ${report.size}</p>
                                </div>
                            </div>
                            <button class="btn-view">
                                ${icons.download}
                                Download
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderCompanyDashboard() {
    return `
        <div class="dashboard">
            <header class="dashboard-header">
                <div class="header-content">
                    <div class="header-info">
                        <h1>Company Portal</h1>
                        <p>Welcome, ${state.currentUser.name}</p>
                    </div>
                    <button class="btn-logout" id="logoutButton">
                        ${icons.logOut}
                        Logout
                    </button>
                </div>
            </header>
            <nav class="dashboard-nav">
                <div class="nav-content">
                    <div class="nav-tabs">
                        <button class="nav-tab green-theme ${state.activeTab === 'jobs' ? 'active' : ''}" data-tab="jobs">
                            ${icons.briefcase}
                            Job Postings
                        </button>
                        <button class="nav-tab green-theme ${state.activeTab === 'applicants' ? 'active' : ''}" data-tab="applicants">
                            ${icons.users}
                            Review Applicants
                        </button>
                    </div>
                </div>
            </nav>
            <main class="dashboard-main" id="dashboardContent">
                ${renderCompanyContent()}
            </main>
        </div>
    `;
}

function renderCompanyContent() {
    switch (state.activeTab) {
        case 'jobs':
            return renderJobPostings();
        case 'applicants':
            return renderApplicantReview();
        default:
            return '';
    }
}

function renderJobPostings() {
    const companyJobs = state.jobs.filter(job => job.companyId === state.currentUser.id);
    
    return `
        <div class="space-y-6">
            <div style="display: flex; align-items: center; justify-between;">
                <div>
                    <h2>Job Postings</h2>
                    <p style="color: #4b5563; margin-top: 0.25rem;">Manage your job vacancies and openings</p>
                </div>
                <button class="btn-green btn-icon" id="newJobButton">
                    ${icons.plus}
                    Post New Job
                </button>
            </div>
            <div class="grid-2">
                ${companyJobs.map(job => {
                    const applicationCount = state.applications.filter(app => app.jobId === job.id).length;
                    return `
                        <div class="card card-padding">
                            <div style="display: flex; align-items: start; justify-between; margin-bottom: 1rem;">
                                <div>
                                    <h3 style="margin-bottom: 0.25rem;">${job.title}</h3>
                                    <span class="job-type">${job.type}</span>
                                </div>
                                <div class="action-buttons">
                                    <button class="btn-view green">${icons.edit}</button>
                                    <button class="btn-delete">${icons.trash}</button>
                                </div>
                            </div>
                            <p style="color: #4b5563; margin-bottom: 1rem;">${job.description}</p>
                            <div class="space-y-2 mb-4">
                                <div style="display: flex; align-items: center; gap: 0.5rem; color: #4b5563;">
                                    ${icons.mapPin} ${job.location}
                                </div>
                                <div style="display: flex; align-items: center; gap: 0.5rem; color: #4b5563;">
                                    ${icons.dollarSign} ${job.salary}
                                </div>
                                <div style="display: flex; align-items: center; gap: 0.5rem; color: #4b5563;">
                                    ${icons.calendar} Posted ${formatDate(job.postedDate)}
                                </div>
                                <div style="display: flex; align-items: center; gap: 0.5rem; color: #4b5563;">
                                    ${icons.users} ${applicationCount} applicants
                                </div>
                            </div>
                            <div class="job-requirements">
                                ${job.requirements.map(req => `<span class="requirement-tag">${req}</span>`).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
            ${companyJobs.length === 0 ? `
                <div class="empty-state">
                    ${icons.briefcase}
                    <p>No job postings yet</p>
                    <p class="sub">Create your first job posting to start receiving applications</p>
                </div>
            ` : ''}
        </div>
    `;
}

function renderApplicantReview() {
    const companyJobs = state.jobs.filter(job => job.companyId === state.currentUser.id);
    const companyJobIds = companyJobs.map(j => j.id);
    const companyApplications = state.applications
        .filter(app => companyJobIds.includes(app.jobId))
        .map(app => ({
            ...app,
            student: state.students.find(s => s.id === app.studentId),
            job: state.jobs.find(j => j.id === app.jobId)
        }));
    
    const statusCounts = {
        total: companyApplications.length,
        applied: companyApplications.filter(a => a.status === 'Applied').length,
        shortlisted: companyApplications.filter(a => a.status === 'Shortlisted').length,
        offered: companyApplications.filter(a => a.status === 'Offered').length
    };
    
    return `
        <div class="space-y-6">
            <div class="stats-grid">
                <div class="stat-card">
                    <p class="stat-label">Total Applications</p>
                    <p class="stat-value">${statusCounts.total}</p>
                </div>
                <div class="stat-card">
                    <p class="stat-label">New Applications</p>
                    <p class="stat-value">${statusCounts.applied}</p>
                </div>
                <div class="stat-card">
                    <p class="stat-label">Shortlisted</p>
                    <p class="stat-value">${statusCounts.shortlisted}</p>
                </div>
                <div class="stat-card">
                    <p class="stat-label">Offers Made</p>
                    <p class="stat-value">${statusCounts.offered}</p>
                </div>
            </div>
            <div class="card">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Applicant</th>
                                <th>Position</th>
                                <th>GPA</th>
                                <th>Skills</th>
                                <th>Applied Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${companyApplications.map(app => {
                                if (!app.student || !app.job) return '';
                                return `
                                    <tr>
                                        <td>
                                            <div>
                                                <p style="color: #1f2937; font-weight: 600;">${app.student.name}</p>
                                                <p style="color: #6b7280;">${app.student.email}</p>
                                            </div>
                                        </td>
                                        <td>${app.job.title}</td>
                                        <td>
                                            <span class="gpa-badge ${getGPAClass(app.student.gpa)}">
                                                ${app.student.gpa.toFixed(2)}
                                            </span>
                                        </td>
                                        <td>
                                            <div style="display: flex; flex-wrap: wrap; gap: 0.25rem;">
                                                ${app.student.skills.slice(0, 2).map(skill => 
                                                    `<span class="requirement-tag">${skill}</span>`
                                                ).join('')}
                                                ${app.student.skills.length > 2 ? `<span style="color: #6b7280;">+${app.student.skills.length - 2}</span>` : ''}
                                            </div>
                                        </td>
                                        <td style="color: #4b5563;">${formatDate(app.appliedDate)}</td>
                                        <td>
                                            <span class="status-badge ${app.status.toLowerCase()}">${app.status}</span>
                                        </td>
                                        <td>
                                            <button class="btn-view green" data-application-id="${app.id}">
                                                ${icons.eye}
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
                ${companyApplications.length === 0 ? `
                    <div class="empty-state">
                        <p>No applications found</p>
                    </div>
                ` : ''}
            </div>
        </div>
        ${state.selectedApplication ? renderApplicationModal(state.selectedApplication) : ''}
    `;
}

function renderApplicationModal(app) {
    if (!app.student || !app.job) return '';
    
    return `
        <div class="modal-overlay" id="applicationModal">
            <div class="modal">
                <div class="modal-header">
                    <h3>Applicant Profile</h3>
                    <button class="btn-close" id="closeModalButton">${icons.x}</button>
                </div>
                <div class="modal-body space-y-6">
                    <div>
                        <h4 class="mb-4">${app.student.name}</h4>
                        <div class="grid-2">
                            <div>
                                <p class="detail-label">Email</p>
                                <p class="detail-value">${app.student.email}</p>
                            </div>
                            <div>
                                <p class="detail-label">Phone</p>
                                <p class="detail-value">${app.student.phone}</p>
                            </div>
                            <div>
                                <p class="detail-label">Degree</p>
                                <p class="detail-value">${app.student.degree}</p>
                            </div>
                            <div>
                                <p class="detail-label">Year</p>
                                <p class="detail-value">Year ${app.student.year}</p>
                            </div>
                            <div>
                                <p class="detail-label">Department</p>
                                <p class="detail-value">${app.student.department}</p>
                            </div>
                            <div>
                                <p class="detail-label">GPA</p>
                                <p class="detail-value">${app.student.gpa.toFixed(2)} / 4.0</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 class="mb-3">Skills</h4>
                        <div class="skills-container">
                            ${app.student.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                    </div>
                    <div>
                        <h4 class="mb-3">Applied Position</h4>
                        <div style="padding: 1rem; background: #f9fafb; border-radius: 0.5rem;">
                            <p style="color: #1f2937; font-weight: 600; margin-bottom: 0.25rem;">${app.job.title}</p>
                            <p style="color: #4b5563; margin-bottom: 0.5rem;">${app.job.description}</p>
                            <p style="color: #6b7280;">Applied on ${formatDate(app.appliedDate)}</p>
                        </div>
                    </div>
                    <div>
                        <h4 class="mb-3">Update Status</h4>
                        <div class="btn-group">
                            ${app.status !== 'Shortlisted' ? `
                                <button class="btn-secondary" data-action="shortlist" data-app-id="${app.id}" style="background: #fef3c7; color: #92400e; border: none;">
                                    ${icons.checkCircle}
                                    Shortlist
                                </button>
                            ` : ''}
                            ${app.status !== 'Offered' ? `
                                <button class="btn-secondary" data-action="offer" data-app-id="${app.id}" style="background: #dcfce7; color: #166534; border: none;">
                                    ${icons.award}
                                    Make Offer
                                </button>
                            ` : ''}
                            ${app.status !== 'Rejected' ? `
                                <button class="btn-secondary" data-action="reject" data-app-id="${app.id}" style="background: #fee2e2; color: #991b1b; border: none;">
                                    ${icons.xCircle}
                                    Reject
                                </button>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Event Listeners
function attachLoginEventListeners() {
    const roleCards = document.querySelectorAll('.role-card');
    roleCards.forEach(card => {
        card.addEventListener('click', () => {
            const role = card.getAttribute('data-role');
            state.selectedRole = role;
            render();
        });
    });
    
    const backButton = document.getElementById('backButton');
    if (backButton) {
        backButton.addEventListener('click', () => {
            state.selectedRole = null;
            render();
        });
    }
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('emailInput').value;
            
            let user;
            if (state.selectedRole === 'student') {
                user = { id: 's1', email, role: 'student', name: 'Sarah Johnson' };
            } else if (state.selectedRole === 'admin') {
                user = { id: 'admin1', email, role: 'admin', name: 'Admin User' };
            } else {
                user = { id: 'c1', email, role: 'company', name: 'TechCorp Inc' };
            }
            
            state.currentUser = user;
            state.activeTab = state.selectedRole === 'student' ? 'profile' : 
                            state.selectedRole === 'admin' ? 'students' : 'jobs';
            render();
        });
    }
}

function attachStudentEventListeners() {
    // Logout
    const logoutButton = document.getElementById('logoutButton');
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            state.currentUser = null;
            state.selectedRole = null;
            state.activeTab = 'profile';
            render();
        });
    }
    
    // Tab navigation
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            state.activeTab = tab.getAttribute('data-tab');
            render();
        });
    });
    
    // Profile editing
    if (state.activeTab === 'profile') {
        const editButton = document.getElementById('editProfileButton');
        if (editButton) {
            editButton.addEventListener('click', () => {
                state.isEditingProfile = true;
                render();
            });
        }
        
        const saveButton = document.getElementById('saveProfileButton');
        if (saveButton) {
            saveButton.addEventListener('click', () => {
                state.studentData.phone = document.getElementById('phoneInput').value;
                state.studentData.department = document.getElementById('departmentInput').value;
                state.studentData.gpa = parseFloat(document.getElementById('gpaInput').value);
                state.isEditingProfile = false;
                render();
            });
        }
        
        const cancelButton = document.getElementById('cancelEditButton');
        if (cancelButton) {
            cancelButton.addEventListener('click', () => {
                state.isEditingProfile = false;
                render();
            });
        }
        
        const addSkillButton = document.getElementById('addSkillButton');
        if (addSkillButton) {
            addSkillButton.addEventListener('click', () => {
                const skillInput = document.getElementById('newSkillInput');
                if (skillInput.value.trim()) {
                    state.studentData.skills.push(skillInput.value.trim());
                    render();
                }
            });
        }
        
        const removeButtons = document.querySelectorAll('.skill-remove');
        removeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const skill = btn.getAttribute('data-skill');
                state.studentData.skills = state.studentData.skills.filter(s => s !== skill);
                render();
            });
        });
    }
    
    // Job Board
    if (state.activeTab === 'jobs') {
        const searchInput = document.getElementById('jobSearchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                state.searchQuery = e.target.value;
                render();
            });
        }
        
        const filterSelect = document.getElementById('jobTypeFilter');
        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => {
                state.filters.jobType = e.target.value;
                render();
            });
        }
        
        const jobCards = document.querySelectorAll('.job-card');
        jobCards.forEach(card => {
            card.addEventListener('click', () => {
                const jobId = card.getAttribute('data-job-id');
                state.selectedJob = state.jobs.find(j => j.id === jobId);
                render();
            });
        });
        
        const applyButton = document.getElementById('applyButton');
        if (applyButton && !applyButton.disabled) {
            applyButton.addEventListener('click', () => {
                const newApplication = {
                    id: `a${Date.now()}`,
                    studentId: state.currentUser.id,
                    jobId: state.selectedJob.id,
                    status: 'Applied',
                    appliedDate: new Date().toISOString().split('T')[0]
                };
                state.applications.push(newApplication);
                render();
            });
        }
    }
}

function attachAdminEventListeners() {
    // Logout
    const logoutButton = document.getElementById('logoutButton');
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            state.currentUser = null;
            state.selectedRole = null;
            state.activeTab = 'students';
            render();
        });
    }
    
    // Tab navigation
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            state.activeTab = tab.getAttribute('data-tab');
            render();
        });
    });
    
    // Student Management
    if (state.activeTab === 'students') {
        const searchInput = document.getElementById('studentSearchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                state.searchQuery = e.target.value;
                render();
            });
        }
        
        const viewButtons = document.querySelectorAll('.btn-view[data-student-id]');
        viewButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const studentId = btn.getAttribute('data-student-id');
                state.selectedStudent = state.students.find(s => s.id === studentId);
                render();
            });
        });
        
        const closeModalButton = document.getElementById('closeModalButton');
        if (closeModalButton) {
            closeModalButton.addEventListener('click', () => {
                state.selectedStudent = null;
                render();
            });
        }
        
        const modal = document.getElementById('studentModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    state.selectedStudent = null;
                    render();
                }
            });
        }
    }
}

function attachCompanyEventListeners() {
    // Logout
    const logoutButton = document.getElementById('logoutButton');
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            state.currentUser = null;
            state.selectedRole = null;
            state.activeTab = 'jobs';
            render();
        });
    }
    
    // Tab navigation
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            state.activeTab = tab.getAttribute('data-tab');
            render();
        });
    });
    
    // Applicant Review
    if (state.activeTab === 'applicants') {
        const viewButtons = document.querySelectorAll('.btn-view[data-application-id]');
        viewButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const appId = btn.getAttribute('data-application-id');
                const app = state.applications.find(a => a.id === appId);
                if (app) {
                    state.selectedApplication = {
                        ...app,
                        student: state.students.find(s => s.id === app.studentId),
                        job: state.jobs.find(j => j.id === app.jobId)
                    };
                    render();
                }
            });
        });
        
        const closeModalButton = document.getElementById('closeModalButton');
        if (closeModalButton) {
            closeModalButton.addEventListener('click', () => {
                state.selectedApplication = null;
                render();
            });
        }
        
        const modal = document.getElementById('applicationModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    state.selectedApplication = null;
                    render();
                }
            });
            
            // Status update buttons
            const actionButtons = modal.querySelectorAll('[data-action]');
            actionButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const action = btn.getAttribute('data-action');
                    const appId = btn.getAttribute('data-app-id');
                    const app = state.applications.find(a => a.id === appId);
                    
                    if (app) {
                        if (action === 'shortlist') app.status = 'Shortlisted';
                        else if (action === 'offer') app.status = 'Offered';
                        else if (action === 'reject') app.status = 'Rejected';
                        
                        state.selectedApplication = null;
                        render();
                    }
                });
            });
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    render();
});
