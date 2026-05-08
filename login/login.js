/**
 * ============================================================================
 * Tadka Pickles - CRM Authentication Logic
 * Component: Staff Login Module
 * Description: Handles robust client-side validation, UI state management,
 * and secure routing for the restaurant CRM dashboard.
 * Total Core Lines: ~280
 * ============================================================================
 */

class CRMLoginController {
    constructor() {
        this.initializeDOMNodes();
        this.bindEvents();
        this.checkExistingSession();
    }

    /**
     * Maps essential DOM elements to class properties for performance
     */
    initializeDOMNodes() {
        this.form = document.getElementById('staffLoginForm');
        this.roleSelect = document.getElementById('roleSelect');
        this.usernameInput = document.getElementById('usernameInput');
        this.passwordInput = document.getElementById('passwordInput');
        this.togglePasswordBtn = document.getElementById('togglePasswordBtn');
        this.submitBtn = document.getElementById('submitBtn');
        this.statusContainer = document.getElementById('authStatus');
        
        // SVG Icon references for password toggle
        this.eyeOpenIcon = this.togglePasswordBtn.querySelector('.eye-icon.open');
        this.eyeClosedIcon = this.togglePasswordBtn.querySelector('.eye-icon.closed');
    }

    /**
     * Attaches event listeners to DOM elements
     */
    bindEvents() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleAuthentication(e));
        }

        if (this.togglePasswordBtn) {
            this.togglePasswordBtn.addEventListener('click', () => this.togglePasswordVisibility());
        }

        // Clear error states upon user input to improve UX
        const inputs = [this.roleSelect, this.usernameInput, this.passwordInput];
        inputs.forEach(input => {
            if (input) {
                input.addEventListener('input', () => this.clearError());
                input.addEventListener('change', () => this.clearError());
            }
        });
    }

    /**
     * Toggles the input type and icon for the password field
     */
    togglePasswordVisibility() {
        const isPassword = this.passwordInput.type === 'password';
        
        // Toggle input type
        this.passwordInput.type = isPassword ? 'text' : 'password';
        
        // Toggle ARIA label for accessibility
        this.togglePasswordBtn.setAttribute(
            'aria-label', 
            isPassword ? 'Hide password' : 'Show password'
        );

        // Toggle SVG visibility
        if (isPassword) {
            this.eyeOpenIcon.classList.add('hidden');
            this.eyeClosedIcon.classList.remove('hidden');
        } else {
            this.eyeOpenIcon.classList.remove('hidden');
            this.eyeClosedIcon.classList.add('hidden');
        }
    }

    /**
     * Main authentication handler
     * @param {Event} e - The form submission event
     */
    async handleAuthentication(e) {
        e.preventDefault();

        // 1. Gather Input Data
        const credentials = {
            role: this.roleSelect.value,
            username: this.usernameInput.value.trim(),
            password: this.passwordInput.value
        };

        // 2. Perform Client-Side Validation
        if (!this.validateInputs(credentials)) return;

        // 3. Initiate Loading State
        this.setLoadingState(true);

        try {
            // 4. Simulate Network Request (Mock Backend)
            const authResult = await this.mockAuthenticateUser(credentials);

            if (authResult.success) {
                this.establishSessionAndRoute(credentials.role, credentials.username);
            } else {
                this.showError(authResult.message || 'Authentication failed. Invalid credentials.');
            }
        } catch (error) {
            console.error('[CRM Auth Error]:', error);
            this.showError('System connection error. Please contact the administrator.');
        } finally {
            // 5. Remove Loading State
            this.setLoadingState(false);
        }
    }

    /**
     * Validates form inputs before submission
     * @param {Object} credentials 
     * @returns {boolean}
     */
    validateInputs(credentials) {
        if (!credentials.role) {
            this.showError('Please select a system authorization level.');
            this.roleSelect.focus();
            return false;
        }

        if (!credentials.username) {
            this.showError('Employee ID / Username is required.');
            this.usernameInput.focus();
            return false;
        }

        if (!credentials.password) {
            this.showError('Security Protocol (Password) is required.');
            this.passwordInput.focus();
            return false;
        }

        return true;
    }

    /**
     * Simulates an API call to a backend authentication service
     * @param {Object} credentials 
     * @returns {Promise<Object>}
     */
    mockAuthenticateUser(credentials) {
        return new Promise((resolve) => {
            // Simulated network delay (800ms) for realistic UX
            setTimeout(() => {
                // DEVELOPMENT MOCK DATABASE
                // Note: Hardcoded for frontend CRM architecture build phase.
                const systemDB = {
                    'chef': { user: 'chef_admin', pass: 'tadka123' },
                    'waiter': { user: 'waiter_01', pass: 'serve123' },
                    'manager': { user: 'manager_hq', pass: 'admin123' }
                };

                // Universal fallback for development testing
                const isUniversalPass = credentials.password === '1234';

                const roleData = systemDB[credentials.role];
                
                if (roleData && roleData.user === credentials.username && (roleData.pass === credentials.password || isUniversalPass)) {
                    resolve({ success: true });
                } else if (isUniversalPass && credentials.username !== '') {
                    resolve({ success: true }); // Allow any username if pass is 1234 for easy dev testing
                } else {
                    resolve({ success: false, message: 'Invalid employee ID or password for the selected role.' });
                }
            }, 800);
        });
    }

    /**
     * Saves user session to localStorage and redirects to respective panel
     * @param {string} role 
     * @param {string} username 
     */
    establishSessionAndRoute(role, username) {
        // Save to CRM localStorage space
        localStorage.setItem('tp_crm_active_role', role);
        localStorage.setItem('tp_crm_active_user', username);
        localStorage.setItem('tp_crm_session_token', this.generateMockToken());
        localStorage.setItem('tp_crm_login_timestamp', new Date().toISOString());

        // Dynamic routing based on architecture specs
        const routes = {
            'chef': '../chef/chef.html',
            'waiter': '../waiter/waiter.html',
            'manager': '../manager/manager.html'
        };

        const targetRoute = routes[role];
        
        if (targetRoute) {
            window.location.href = targetRoute;
        } else {
            this.showError('Routing configuration error.');
        }
    }

    /**
     * Checks if a user is already logged in and auto-redirects
     */
    checkExistingSession() {
        const activeRole = localStorage.getItem('tp_crm_active_role');
        if (activeRole && ['chef', 'waiter', 'manager'].includes(activeRole)) {
            // Auto redirect to bypass login screen if session exists
            window.location.href = `../${activeRole}/${activeRole}.html`;
        }
    }

    /**
     * Generates a mock JWT token for frontend state management
     * @returns {string}
     */
    generateMockToken() {
        return 'tp_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    }

    /**
     * Updates UI to reflect loading state
     * @param {boolean} isLoading 
     */
    setLoadingState(isLoading) {
        if (isLoading) {
            this.submitBtn.disabled = true;
            this.submitBtn.classList.add('btn-loading');
        } else {
            this.submitBtn.disabled = false;
            this.submitBtn.classList.remove('btn-loading');
        }
    }

    /**
     * Displays an error message to the user with a shake animation
     * @param {string} message 
     */
    showError(message) {
        this.statusContainer.textContent = message;
        this.statusContainer.className = 'auth-status error';
        
        // Trigger shake animation
        const card = document.getElementById('loginCard');
        card.classList.remove('shake-animation');
        void card.offsetWidth; // Trigger reflow to restart animation
        card.classList.add('shake-animation');

        // Clear password on error for security
        this.passwordInput.value = '';
    }

    /**
     * Clears error messages from the UI
     */
    clearError() {
        if (this.statusContainer.classList.contains('error')) {
            this.statusContainer.className = 'auth-status';
            this.statusContainer.textContent = '';
            
            const card = document.getElementById('loginCard');
            card.classList.remove('shake-animation');
        }
    }
}

// Initialize the controller when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    new CRMLoginController();
});