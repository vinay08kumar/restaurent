/**
 * Tadka Pickles CRM - Storage Utility Module
 * Description: A centralized service to handle all database operations using localStorage.
 * This ensures data is saved, retrieved, and parsed safely across all dashboards.
 */

/**
 * Saves data to localStorage.
 * Automatically converts JavaScript objects/arrays into JSON strings.
 * 
 * @param {string} key - The name of the storage bin (e.g., 'tp_crm_orders').
 * @param {any} data - The data to save (usually an array or object).
 */
export const saveData = (key, data) => {
    try {
        const stringifiedData = JSON.stringify(data);
        localStorage.setItem(key, stringifiedData);
    } catch (error) {
        console.error(`Error saving data for key "${key}":`, error);
    }
};

/**
 * Retrieves data from localStorage.
 * Automatically parses JSON strings back into JavaScript objects/arrays.
 * 
 * @param {string} key - The name of the storage bin to retrieve.
 * @param {any} defaultValue - What to return if no data exists (defaults to an empty array []).
 * @returns {any} The parsed data or the defaultValue.
 */
export const getData = (key, defaultValue = []) => {
    try {
        const storedData = localStorage.getItem(key);
        if (storedData === null) {
            return defaultValue; // Return empty array/object if nothing is saved yet
        }
        return JSON.parse(storedData);
    } catch (error) {
        console.error(`Error retrieving data for key "${key}":`, error);
        return defaultValue; // Fallback to safe default if parsing fails
    }
};

/**
 * Updates an entire dataset in localStorage.
 * Since localStorage completely overwrites data with the same key, this function 
 * acts as a safe wrapper to update existing records.
 * 
 * @param {string} key - The name of the storage bin.
 * @param {any} newData - The complete new dataset to replace the old one.
 */
export const updateData = (key, newData) => {
    try {
        // In localStorage, updating the whole list is the same as saving it again.
        // We wrap it here to make our app logic cleaner and easier to read.
        saveData(key, newData);
    } catch (error) {
        console.error(`Error updating data for key "${key}":`, error);
    }
};

/**
 * Removes a specific key and its data from localStorage.
 * Useful for deleting specific records (like a logged-in user session).
 * 
 * @param {string} key - The name of the storage bin to delete.
 */
export const removeData = (key) => {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error(`Error removing data for key "${key}":`, error);
    }
};

/**
 * Clears ALL data from localStorage.
 * Warning: This wipes the entire database. Use carefully (e.g., for a hard system reset).
 */
export const clearStorage = () => {
    try {
        localStorage.clear();
        console.log("System storage has been completely cleared.");
    } catch (error) {
        console.error("Error clearing local storage:", error);
    }
};