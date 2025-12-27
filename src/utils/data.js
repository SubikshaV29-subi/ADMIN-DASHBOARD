export const userData = [
  { id: 1, name: 'John Smith', email: 'john@example.com', role: 'Admin', status: 'active', joinDate: '2023-01-15' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', role: 'User', status: 'active', joinDate: '2023-02-20' },
  { id: 3, name: 'Michael Chen', email: 'michael@example.com', role: 'Editor', status: 'pending', joinDate: '2023-03-10' },
  { id: 4, name: 'Emma Wilson', email: 'emma@example.com', role: 'User', status: 'active', joinDate: '2023-01-28' },
  { id: 5, name: 'David Brown', email: 'david@example.com', role: 'User', status: 'inactive', joinDate: '2023-02-15' },
];

export const revenueData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Revenue 2023',
      data: [6500, 7900, 8100, 9800, 11500, 12800, 14200, 16800, 19200, 21000, 23400, 25800],
      borderColor: '#4361ee',
      backgroundColor: 'rgba(67, 97, 238, 0.1)',
    }
  ]
};

export const orderStats = {
  total: 1258,
  completed: 984,
  pending: 184,
  cancelled: 90,
  revenue: 46591
};