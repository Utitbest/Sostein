// Mock data for the SaaS dashboard

export const companies = [
  { id: 1, name: 'TechCorp', slug: 'techcorp' },
  { id: 2, name: 'DesignStudio', slug: 'designstudio' },
  { id: 3, name: 'StartupHub', slug: 'startuphub' },
];

export const employees = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@techcorp.com',
    department: 'Engineering',
    position: 'Senior Developer',
    status: 'active',
    joinDate: '2022-03-15',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'Mike Chen',
    email: 'mike.chen@techcorp.com',
    department: 'Product',
    position: 'Product Manager',
    status: 'active',
    joinDate: '2021-06-20',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'Emma Davis',
    email: 'emma.davis@techcorp.com',
    department: 'HR',
    position: 'HR Manager',
    status: 'active',
    joinDate: '2020-01-10',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'James Wilson',
    email: 'james.wilson@techcorp.com',
    department: 'Engineering',
    position: 'DevOps Engineer',
    status: 'on-leave',
    joinDate: '2022-09-05',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
];

export const projects = [
  {
    id: 1,
    name: 'Mobile App Redesign',
    status: 'in-progress',
    progress: 65,
    startDate: '2024-01-15',
    dueDate: '2024-06-30',
    team: ['Sarah Johnson', 'Mike Chen'],
    description: 'Complete UI/UX redesign of mobile app',
  },
  {
    id: 2,
    name: 'API Integration',
    status: 'completed',
    progress: 100,
    startDate: '2023-11-01',
    dueDate: '2024-02-28',
    team: ['James Wilson'],
    description: 'Third-party API integration and documentation',
  },
  {
    id: 3,
    name: 'Database Optimization',
    status: 'in-progress',
    progress: 45,
    startDate: '2024-02-01',
    dueDate: '2024-05-15',
    team: ['James Wilson', 'Sarah Johnson'],
    description: 'Query optimization and indexing strategy',
  },
];

export const tasks = [
  {
    id: 1,
    title: 'Design login flow',
    projectId: 1,
    status: 'completed',
    priority: 'high',
    assignee: 'Sarah Johnson',
    dueDate: '2024-03-01',
  },
  {
    id: 2,
    title: 'Implement payment gateway',
    projectId: 1,
    status: 'in-progress',
    priority: 'high',
    assignee: 'Sarah Johnson',
    dueDate: '2024-04-15',
  },
  {
    id: 3,
    title: 'Write API documentation',
    projectId: 2,
    status: 'completed',
    priority: 'medium',
    assignee: 'James Wilson',
    dueDate: '2024-02-20',
  },
  {
    id: 4,
    title: 'Database indexing',
    projectId: 3,
    status: 'in-progress',
    priority: 'medium',
    assignee: 'James Wilson',
    dueDate: '2024-05-10',
  },
  {
    id: 5,
    title: 'Performance testing',
    projectId: 3,
    status: 'todo',
    priority: 'high',
    assignee: 'Sarah Johnson',
    dueDate: '2024-05-01',
  },
];

export const attendanceRecords = [
  {
    id: 1,
    employeeId: 1,
    date: '2024-03-08',
    checkIn: '09:00',
    checkOut: '18:00',
    status: 'present',
  },
  {
    id: 2,
    employeeId: 2,
    date: '2024-03-08',
    checkIn: '08:45',
    checkOut: '17:30',
    status: 'present',
  },
  {
    id: 3,
    employeeId: 3,
    date: '2024-03-08',
    checkIn: null,
    checkOut: null,
    status: 'absent',
  },
  {
    id: 4,
    employeeId: 4,
    date: '2024-03-08',
    checkIn: null,
    checkOut: null,
    status: 'on-leave',
  },
];

export const leaveRequests = [
  {
    id: 1,
    employeeId: 1,
    type: 'annual',
    startDate: '2024-04-15',
    endDate: '2024-04-19',
    status: 'approved',
    reason: 'Vacation',
  },
  {
    id: 2,
    employeeId: 2,
    type: 'sick',
    startDate: '2024-03-10',
    endDate: '2024-03-10',
    status: 'pending',
    reason: 'Medical appointment',
  },
];

export const performanceReviews = [
  {
    id: 1,
    employeeId: 1,
    reviewDate: '2024-01-15',
    rating: 4.5,
    reviewer: 'Emma Davis',
    comments: 'Excellent technical skills and leadership',
  },
  {
    id: 2,
    employeeId: 2,
    reviewDate: '2024-01-20',
    rating: 4.0,
    reviewer: 'Emma Davis',
    comments: 'Good product sense and communication',
  },
];

export const dashboardMetrics = {
  totalEmployees: 4,
  activeProjects: 2,
  completedTasks: 2,
  averageAttendance: 92,
  employeesOnLeave: 1,
  pendingLeaveRequests: 1,
};

export const activityLog = [
  {
    id: 1,
    type: 'employee-added',
    description: 'New employee Sarah Johnson added',
    timestamp: '2024-03-08T10:30:00',
  },
  {
    id: 2,
    type: 'project-updated',
    description: 'Mobile App Redesign progress updated to 65%',
    timestamp: '2024-03-08T09:15:00',
  },
  {
    id: 3,
    type: 'leave-approved',
    description: 'Leave request approved for Sarah Johnson',
    timestamp: '2024-03-08T08:00:00',
  },
  {
    id: 4,
    type: 'task-completed',
    description: 'Task "Design login flow" marked as completed',
    timestamp: '2024-03-07T16:45:00',
  },
];
