/**
 * Tadka Pickles CRM - Global Utilities Module
 * Description: A collection of reusable helper functions used across 
 * the Customer, Chef, Waiter, and Manager dashboards.
 */

/**
 * Generates a unique random ID.
 * Useful for creating new order IDs, customer IDs, or unique HTML elements.
 * 
 * @param {string} prefix - An optional prefix (e.g., 'ORD' results in 'ORD_4x9a2b')
 * @returns {string} A unique alphanumeric string.
 */
export const generateId = (prefix = 'ID') => {
    // Math.random().toString(36) creates a random base-36 string (numbers + letters)
    const randomString = Math.random().toString(36).substring(2, 9).toUpperCase();
    return `${prefix}_${randomString}`;
};

/**
 * Formats a raw number into a clean currency string.
 * Automatically handles commas and decimals.
 * 
 * @param {number|string} amount - The amount to format.
 * @param {string} currency - The currency code (default is USD).
 * @returns {string} Formatted currency (e.g., "$1,234.50")
 */
export const formatCurrency = (amount, currency = 'USD') => {
    // Ensure we are working with a number, fallback to 0 if invalid
    const number = parseFloat(amount) || 0;
    
    // Intl.NumberFormat is a built-in JS tool for formatting numbers perfectly
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(number);
};

/**
 * Converts a raw date string or timestamp into a human-readable format.
 * 
 * @param {string|Date} dateInput - The date to format.
 * @returns {string} Formatted date (e.g., "Oct 24, 2026, 2:30 PM")
 */
export const formatDate = (dateInput) => {
    const date = new Date(dateInput);
    
    // Check if the date is invalid
    if (isNaN(date)) return 'Invalid Date';

    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
};

/**
 * Capitalizes the first letter of a string and makes the rest lowercase.
 * Useful for cleaning up user inputs or standardizing status badges.
 * 
 * @param {string} text - The text to capitalize.
 * @returns {string} Capitalized text (e.g., "pEnDinG" -> "Pending")
 */
export const capitalizeText = (text) => {
    if (!text || typeof text !== 'string') return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

/**
 * Calculates tax based on a given amount and rate.
 * 
 * @param {number} amount - The base subtotal.
 * @param {number} taxRate - The tax percentage as a decimal (e.g., 0.08 for 8%).
 * @returns {number} The calculated tax amount rounded to 2 decimal places.
 */
export const calculateTax = (amount, taxRate = 0.08) => {
    const num = parseFloat(amount) || 0;
    // Calculate tax and use Number() to ensure it returns a number, not a string
    return Number((num * taxRate).toFixed(2));
};

/**
 * Delays the execution of a function until after a specific amount of time has passed 
 * since the last time it was called.
 * Highly useful for search bars (so it doesn't search on every single keystroke).
 * 
 * @param {Function} fn - The function to delay.
 * @param {number} delay - The delay in milliseconds (default is 300ms).
 * @returns {Function} A new debounced function.
 */
export const debounce = (fn, delay = 300) => {
    let timeoutId;
    return function (...args) {
        // Clear the previous timer if the user acts again before the delay finishes
        clearTimeout(timeoutId);
        // Start a new timer
        timeoutId = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
};

/**
 * Displays a non-intrusive floating "Toast" notification on the screen.
 * Automatically creates its own HTML/CSS if it doesn't exist, so it's plug-and-play!
 * 
 * @param {string} message - The text to display.
 * @param {string} type - 'success', 'error', 'warning', or 'info'.
 */
export const showToast = (message, type = 'success') => {
    // 1. Check if our container exists, if not, create it
    let container = document.getElementById('crm-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'crm-toast-container';
        // Container styles
        container.style.position = 'fixed';
        container.style.top = '20px';
        container.style.right = '20px';
        container.style.zIndex = '9999';
        container.style.display = 'flex';
        container.style.flexDirection = 'column';
        container.style.gap = '10px';
        container.style.pointerEvents = 'none'; // Lets clicks pass through
        document.body.appendChild(container);
    }

    // 2. Determine color based on type
    const colors = {
        success: '#10B981', // Green
        error: '#EF4444',   // Red
        warning: '#F59E0B', // Yellow/Orange
        info: '#3B82F6'     // Blue
    };
    const bgColor = colors[type] || colors.info;

    // 3. Create the toast element
    const toast = document.createElement('div');
    toast.innerText = message;
    
    // 4. Apply inline styles to the toast
    toast.style.backgroundColor = bgColor;
    toast.style.color = '#ffffff';
    toast.style.padding = '14px 24px';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
    toast.style.fontFamily = 'Inter, sans-serif';
    toast.style.fontSize = '14px';
    toast.style.fontWeight = '500';
    toast.style.opacity = '0'; // Start invisible for animation
    toast.style.transform = 'translateY(-20px)';
    toast.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';

    // 5. Add to screen
    container.appendChild(toast);

    // 6. Trigger entry animation (slight delay needed for browser to register CSS)
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 10);

    // 7. Remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        // Wait for animation to finish before removing from HTML
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};