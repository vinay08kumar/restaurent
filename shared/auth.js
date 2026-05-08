/**
 * Tadka Pickles CRM - Authentication Utility Module
 * Description: Manages user sessions, role verification, and secure routing.
 */

// The key used to store the user's session in localStorage
const SESSION_KEY = 'tp_crm_user_session';

/**
 * ==========================================
 * Authentication Functions
 * ==========================================
 */

/**
 * Retrieves the currently logged-in user from storage.
 * 
 * @returns {Object|null} The user object { username, role, token } or null if not logged in.
 */
export const getCurrentUser = () => {
    try {
        const sessionData = localStorage.getItem(SESSION_KEY);
        if (!sessionData) return null;
        return JSON.parse(sessionData);
    } catch (error) {
        console.error("Error reading user session:", error);
        return null;
    }
};

/**
 * Authenticates a user and establishes a session.
 * (Currently uses a mock check for frontend development. Later, this connects to your backend API).
 * 
 * @param {string} username - The entered username.
 * @param {string} password - The entered password.
 * @param {string} role - The selected role (chef, waiter, manager).
 * @returns {boolean} True if login is successful, false otherwise.
 */
export const loginUser = (username, password, role) => {
    // DEVELOPMENT MOCK AUTHENTICATION
    // In a real app, you would send this to Node.js/MongoDB to verify.
    // For now, we accept a universal password "1234" or matching mock credentials.
    const isValidLogin = password === '1234' || password === 'password123';

    if (isValidLogin) {
        // 1. Create the session object
        const userSession = {
            username: username,
            role: role,
            token: `token_${Math.random().toString(36).substr(2)}`, // Fake security token
            loginTime: new Date().toISOString()
        };

        // 2. Save session to localStorage
        localStorage.setItem(SESSION_KEY, JSON.stringify(userSession));

        // 3. Route the user to their correct dashboard
        redirectUserByRole(role);
        return true;
    }

    return false; // Login failed
};

/**
 * Clears the user's session and kicks them back to the login page.
 */
export const logoutUser = () => {
    localStorage.removeItem(SESSION_KEY);
    
    // Determine path back to login based on standard folder structure
    // (Assuming this is called from inside /chef, /waiter, or /manager)
    window.location.href = '../login/login.html';
};

/**
 * ==========================================
 * Security & Routing Functions
 * ==========================================
 */

/**
 * Helper function to send users to their specific dashboard based on their role.
 * @param {string} role - The user's role.
 */
const redirectUserByRole = (role) => {
    const routes = {
        'chef': '../chef/chef.html',
        'waiter': '../waiter/waiter.html',
        'manager': '../manager/manager.html'
    };

    if (routes[role]) {
        window.location.href = routes[role];
    } else {
        console.error("Invalid role routing attempted.");
    }
};

/**
 * Security Check 1: Verifies that SOMEONE is logged in.
 * Use this at the very top of pages that require a login, but don't care about the role.
 */
export const checkAuth = () => {
    const user = getCurrentUser();
    
    if (!user) {
        alert("Session expired or unauthorized. Please log in.");
        window.location.href = '../login/login.html';
        return false;
    }
    return true;
};

/**
 * Security Check 2: Verifies that the logged-in user has the CORRECT role.
 * Use this to protect specific dashboards (e.g., stopping a Waiter from opening the Manager panel).
 * 
 * @param {string} requiredRole - The role required to view the page ('chef', 'waiter', 'manager').
 */
export const checkRole = (requiredRole) => {
    // First, make sure they are logged in at all
    if (!checkAuth()) return;

    const user = getCurrentUser();

    // Second, check if their role matches the requirement
    if (user.role !== requiredRole) {
        alert(`Access Denied. This page requires ${requiredRole} clearance.`);
        
        // Kick them back to their own approved dashboard
        redirectUserByRole(user.role);
    }
};