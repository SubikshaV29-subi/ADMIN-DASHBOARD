/**
 * Admin Dashboard Constants
 * Centralized file for all static data, configurations, and constants
 */

// ============================================
// THEME CONSTANTS
// ============================================

export const THEME = {
  // Light Mode Colors
  LIGHT: {
    PRIMARY: '#4361ee',
    PRIMARY_LIGHT: '#4895ef',
    SECONDARY: '#3f37c9',
    SUCCESS: '#4fd1c5',
    WARNING: '#f72585',
    DANGER: '#ef233c',
    INFO: '#4cc9f0',
    
    BACKGROUND: '#f8f9fa',
    CARD: '#ffffff',
    TEXT: '#212529',
    TEXT_SECONDARY: '#6c757d',
    BORDER: '#e9ecef',
    SHADOW: '0 10px 20px rgba(0,0,0,0.08)',
    HOVER_SHADOW: '0 15px 30px rgba(0,0,0,0.12)',
    
    // Chart Colors
    CHART_PRIMARY: '#4361ee',
    CHART_SECONDARY: '#4cc9f0',
    CHART_SUCCESS: '#4fd1c5',
    CHART_WARNING: '#f72585',
    CHART_DANGER: '#ef233c',
  },
  
  // Dark Mode Colors
  DARK: {
    PRIMARY: '#4895ef',
    PRIMARY_LIGHT: '#4361ee',
    SECONDARY: '#4cc9f0',
    SUCCESS: '#4fd1c5',
    WARNING: '#f72585',
    DANGER: '#ef233c',
    INFO: '#4cc9f0',
    
    BACKGROUND: '#1a1d28',
    CARD: '#2d3240',
    TEXT: '#f8f9fa',
    TEXT_SECONDARY: '#a0a3a8',
    BORDER: '#3a3f4d',
    SHADOW: '0 10px 20px rgba(0,0,0,0.2)',
    HOVER_SHADOW: '0 15px 30px rgba(0,0,0,0.3)',
    
    // Chart Colors
    CHART_PRIMARY: '#4895ef',
    CHART_SECONDARY: '#4cc9f0',
    CHART_SUCCESS: '#4fd1c5',
    CHART_WARNING: '#f72585',
    CHART_DANGER: '#ef233c',
  },
  
  // Common Colors (theme-agnostic)
  COMMON: {
    WHITE: '#ffffff',
    BLACK: '#000000',
    GRAY_100: '#f8f9fa',
    GRAY_200: '#e9ecef',
    GRAY_300: '#dee2e6',
    GRAY_400: '#ced4da',
    GRAY_500: '#adb5bd',
    GRAY_600: '#6c757d',
    GRAY_700: '#495057',
    GRAY_800: '#343a40',
    GRAY_900: '#212529',
  },
  
  // Status Colors
  STATUS: {
    ACTIVE: '#4fd1c5',
    INACTIVE: '#6c757d',
    PENDING: '#ffc107',
    COMPLETED: '#4fd1c5',
    FAILED: '#ef233c',
    PROCESSING: '#4361ee',
    CANCELLED: '#6c757d',
  },
};

// ============================================
// DASHBOARD STATS DATA
// ============================================

export const DASHBOARD_STATS = [
  {
    id: 1,
    title: 'Total Users',
    value: '12,584',
    change: 12.5,
    icon: 'fas fa-users',
    color: 'primary',
    prefix: '',
    suffix: '',
    description: 'Active users this month',
  },
  {
    id: 2,
    title: 'Total Revenue',
    value: '46,591',
    change: 8.2,
    icon: 'fas fa-dollar-sign',
    color: 'success',
    prefix: '$',
    suffix: '',
    description: 'Revenue generated this month',
  },
  {
    id: 3,
    title: 'Total Orders',
    value: '1,258',
    change: -2.1,
    icon: 'fas fa-shopping-cart',
    color: 'warning',
    prefix: '',
    suffix: '',
    description: 'Orders placed this month',
  },
  {
    id: 4,
    title: 'Conversion Rate',
    value: '3.12',
    change: 5.7,
    icon: 'fas fa-chart-line',
    color: 'info',
    prefix: '',
    suffix: '%',
    description: 'Visitor to customer rate',
  },
  {
    id: 5,
    title: 'Avg. Session',
    value: '4:32',
    change: 3.2,
    icon: 'fas fa-clock',
    color: 'secondary',
    prefix: '',
    suffix: ' mins',
    description: 'Average session duration',
  },
  {
    id: 6,
    title: 'Bounce Rate',
    value: '24.5',
    change: -1.8,
    icon: 'fas fa-sign-out-alt',
    color: 'danger',
    prefix: '',
    suffix: '%',
    description: 'Percentage of single-page sessions',
  },
];

// ============================================
// NAVIGATION MENU ITEMS
// ============================================

export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'fas fa-chart-bar',
    path: '/',
    badge: null,
  },
  {
    id: 'users',
    label: 'Users',
    icon: 'fas fa-users',
    path: '/users',
    badge: 3,
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: 'fas fa-shopping-cart',
    path: '/orders',
    badge: 12,
  },
  {
    id: 'products',
    label: 'Products',
    icon: 'fas fa-box',
    path: '/products',
    badge: null,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: 'fas fa-chart-line',
    path: '/analytics',
    badge: 'NEW',
  },
  {
    id: 'messages',
    label: 'Messages',
    icon: 'fas fa-comments',
    path: '/messages',
    badge: 5,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'fas fa-cog',
    path: '/settings',
    badge: null,
  },
];

// ============================================
// RECENT ACTIVITY DATA
// ============================================

export const RECENT_ACTIVITIES = [
  {
    id: 1,
    user: 'John Smith',
    avatar: 'JS',
    action: 'placed an order',
    target: 'iPhone 13 Pro',
    time: '2 min ago',
    status: 'completed',
    statusColor: THEME.STATUS.COMPLETED,
  },
  {
    id: 2,
    user: 'Sarah Johnson',
    avatar: 'SJ',
    action: 'subscribed to',
    target: 'Premium Plan',
    time: '15 min ago',
    status: 'completed',
    statusColor: THEME.STATUS.COMPLETED,
  },
  {
    id: 3,
    user: 'Michael Chen',
    avatar: 'MC',
    action: 'requested a',
    target: 'refund',
    time: '1 hour ago',
    status: 'pending',
    statusColor: THEME.STATUS.PENDING,
  },
  {
    id: 4,
    user: 'Emma Wilson',
    avatar: 'EW',
    action: 'updated profile',
    target: 'information',
    time: '3 hours ago',
    status: 'completed',
    statusColor: THEME.STATUS.COMPLETED,
  },
  {
    id: 5,
    user: 'David Brown',
    avatar: 'DB',
    action: 'cancelled',
    target: 'Order #4562',
    time: '5 hours ago',
    status: 'cancelled',
    statusColor: THEME.STATUS.CANCELLED,
  },
  {
    id: 6,
    user: 'Lisa Taylor',
    avatar: 'LT',
    action: 'left a',
    target: '5-star review',
    time: '1 day ago',
    status: 'completed',
    statusColor: THEME.STATUS.COMPLETED,
  },
  {
    id: 7,
    user: 'Robert Garcia',
    avatar: 'RG',
    action: 'contacted',
    target: 'support',
    time: '2 days ago',
    status: 'processing',
    statusColor: THEME.STATUS.PROCESSING,
  },
];

// ============================================
// CHART DATA CONSTANTS
// ============================================

export const CHART_CONFIG = {
  // Revenue Chart
  REVENUE: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    data: [6500, 7900, 8100, 9800, 11500, 12800, 14200, 16800, 19200, 21000, 23400, 25800],
    label: 'Monthly Revenue',
  },
  
  // Orders Chart
  ORDERS: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    data: [320, 450, 380, 520],
    label: 'Weekly Orders',
  },
  
  // User Activity Chart
  USER_ACTIVITY: {
    labels: ['Active Users', 'New Users', 'Returning Users', 'Inactive Users'],
    data: [45, 25, 20, 10],
    colors: [THEME.COMMON.GRAY_900, THEME.COMMON.GRAY_700, THEME.COMMON.GRAY_500, THEME.COMMON.GRAY_300],
  },
  
  // Traffic Sources
  TRAFFIC_SOURCES: {
    labels: ['Direct', 'Social', 'Referral', 'Email', 'Organic'],
    data: [35, 25, 20, 15, 5],
    colors: ['#4361ee', '#4cc9f0', '#f72585', '#4fd1c5', '#ffc107'],
  },
};

// ============================================
// USER DATA
// ============================================

export const USERS = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john@example.com',
    role: 'Admin',
    status: 'active',
    joinDate: '2023-01-15',
    avatar: 'JS',
    lastActive: '2 minutes ago',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2023-02-20',
    avatar: 'SJ',
    lastActive: '15 minutes ago',
  },
  {
    id: 3,
    name: 'Michael Chen',
    email: 'michael@example.com',
    role: 'Editor',
    status: 'pending',
    joinDate: '2023-03-10',
    avatar: 'MC',
    lastActive: '1 hour ago',
  },
  {
    id: 4,
    name: 'Emma Wilson',
    email: 'emma@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2023-01-28',
    avatar: 'EW',
    lastActive: '3 hours ago',
  },
  {
    id: 5,
    name: 'David Brown',
    email: 'david@example.com',
    role: 'User',
    status: 'inactive',
    joinDate: '2023-02-15',
    avatar: 'DB',
    lastActive: '2 days ago',
  },
];

// ============================================
// ORDER DATA
// ============================================

export const ORDERS = [
  {
    id: '#ORD-001',
    customer: 'John Smith',
    date: '2023-10-15',
    amount: 249.99,
    status: 'completed',
    product: 'iPhone 13 Pro',
  },
  {
    id: '#ORD-002',
    customer: 'Sarah Johnson',
    date: '2023-10-14',
    amount: 129.99,
    status: 'processing',
    product: 'Wireless Earbuds',
  },
  {
    id: '#ORD-003',
    customer: 'Michael Chen',
    date: '2023-10-13',
    amount: 89.99,
    status: 'pending',
    product: 'Smart Watch',
  },
  {
    id: '#ORD-004',
    customer: 'Emma Wilson',
    date: '2023-10-12',
    amount: 199.99,
    status: 'completed',
    product: 'Tablet',
  },
  {
    id: '#ORD-005',
    customer: 'David Brown',
    date: '2023-10-11',
    amount: 59.99,
    status: 'cancelled',
    product: 'Phone Case',
  },
];

// ============================================
// APP CONSTANTS & CONFIGURATION
// ============================================

export const APP_CONFIG = {
  APP_NAME: 'Admin Dashboard',
  APP_VERSION: '1.0.0',
  COMPANY_NAME: 'TechCorp Inc.',
  SUPPORT_EMAIL: 'support@admin-dashboard.com',
  COPYRIGHT_YEAR: new Date().getFullYear(),
  
  // API Configuration
  API: {
    BASE_URL: process.env.REACT_APP_API_URL || 'https://api.admin-dashboard.com',
    TIMEOUT: 30000,
    RETRY_ATTEMPTS: 3,
  },
  
  // Local Storage Keys
  STORAGE_KEYS: {
    THEME: 'admin-dashboard-theme',
    USER: 'admin-dashboard-user',
    TOKEN: 'admin-dashboard-token',
    SETTINGS: 'admin-dashboard-settings',
  },
  
  // Breakpoints for responsive design
  BREAKPOINTS: {
    XS: 480,
    SM: 768,
    MD: 992,
    LG: 1200,
    XL: 1400,
  },
  
  // Animation Durations
  ANIMATION: {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500,
  },
};

// ============================================
// NOTIFICATION DATA
// ============================================

export const NOTIFICATIONS = [
  {
    id: 1,
    title: 'New user registered',
    message: 'Sarah Johnson just signed up',
    time: '5 min ago',
    icon: 'fas fa-user-plus',
    type: 'info',
    read: false,
  },
  {
    id: 2,
    title: 'Order completed',
    message: 'Order #ORD-001 has been delivered',
    time: '1 hour ago',
    icon: 'fas fa-check-circle',
    type: 'success',
    read: false,
  },
  {
    id: 3,
    title: 'Server alert',
    message: 'CPU usage is above 80%',
    time: '2 hours ago',
    icon: 'fas fa-exclamation-triangle',
    type: 'warning',
    read: true,
  },
  {
    id: 4,
    title: 'Payment received',
    message: 'New payment of $249.99 received',
    time: '1 day ago',
    icon: 'fas fa-dollar-sign',
    type: 'success',
    read: true,
  },
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Get color based on status
 * @param {string} status - Status string
 * @returns {string} Color code
 */
export const getStatusColor = (status) => {
  const statusMap = {
    active: THEME.STATUS.ACTIVE,
    inactive: THEME.STATUS.INACTIVE,
    pending: THEME.STATUS.PENDING,
    completed: THEME.STATUS.COMPLETED,
    failed: THEME.STATUS.FAILED,
    processing: THEME.STATUS.PROCESSING,
    cancelled: THEME.STATUS.CANCELLED,
  };
  
  return statusMap[status.toLowerCase()] || THEME.COMMON.GRAY_500;
};

/**
 * Format currency
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format date
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

/**
 * Get initials from name
 * @param {string} name - Full name
 * @returns {string} Initials (max 2 characters)
 */
export const getInitials = (name) => {
  if (!name) return '??';
  
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Generate random ID
 * @param {number} length - Length of ID
 * @returns {string} Random ID
 */
export const generateId = (length = 8) => {
  return Math.random().toString(36).substring(2, 2 + length).toUpperCase();
};

// ============================================
// EXPORT ALL CONSTANTS
// ============================================

export default {
  THEME,
  DASHBOARD_STATS,
  NAV_ITEMS,
  RECENT_ACTIVITIES,
  CHART_CONFIG,
  USERS,
  ORDERS,
  APP_CONFIG,
  NOTIFICATIONS,
  getStatusColor,
  formatCurrency,
  formatDate,
  getInitials,
  generateId,
};