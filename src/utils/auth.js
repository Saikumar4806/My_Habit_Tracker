// Authentication utilities
const USERS_KEY = 'habitflow_users';
const CURRENT_USER_KEY = 'habitflow_current_user';

export const authService = {
  // Register a new user
  register: (username, password) => {
    const users = authService.getAllUsers();
    
    if (users[username]) {
      throw new Error('Username already exists');
    }

    users[username] = {
      password: btoa(password), // Simple encoding (not secure for production)
      createdAt: new Date().toISOString()
    };

    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return username;
  },

  // Login user
  login: (username, password) => {
    const users = authService.getAllUsers();
    const user = users[username];

    if (!user) {
      throw new Error('User not found');
    }

    if (atob(user.password) !== password) {
      throw new Error('Invalid password');
    }

    localStorage.setItem(CURRENT_USER_KEY, username);
    return username;
  },

  // Logout user
  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  // Get current logged-in user
  getCurrentUser: () => {
    return localStorage.getItem(CURRENT_USER_KEY);
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!authService.getCurrentUser();
  },

  // Get all users (for internal use)
  getAllUsers: () => {
    try {
      const users = localStorage.getItem(USERS_KEY);
      return users ? JSON.parse(users) : {};
    } catch {
      return {};
    }
  },

  // Get user-specific storage key
  getUserStorageKey: (username) => {
    return `habitflow_data_${username}`;
  }
};
