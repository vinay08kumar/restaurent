/**
 * Restaurant Order Management Module
 * Description: Handles all CRUD (Create, Read, Update, Delete) operations 
 * and business logic for restaurant orders using localStorage.
 */

// The secret key we use to store our data in the browser's memory
const STORAGE_KEY = 'restaurant_orders_db';

/**
 * ==========================================
 * Core Utility Functions (Internal Use)
 * ==========================================
 */

/**
 * Helper function to generate a unique Order ID.
 * Example output: "ORD-8F3A2C"
 * @returns {string} A unique alphanumeric order ID.
 */
const generateOrderId = () => {
    // Uses the current timestamp and a random string to ensure uniqueness
    const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `ORD-${randomPart}`;
};

/**
 * Helper function to save the entire orders array back to localStorage.
 * @param {Array} ordersArray - The updated list of all orders.
 */
const saveOrdersToStorage = (ordersArray) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ordersArray));
    } catch (error) {
        console.error("Error saving orders to database:", error);
    }
};

/**
 * ==========================================
 * Exported Functions (Used by Dashboards)
 * ==========================================
 */

/**
 * Retrieves all orders from the database.
 * @returns {Array} An array of order objects (or an empty array if none exist).
 */
export const getOrders = () => {
    try {
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (!storedData) return [];
        return JSON.parse(storedData);
    } catch (error) {
        console.error("Error retrieving orders:", error);
        return [];
    }
};

/**
 * Creates a new order, assigns an ID and timestamp, and saves it.
 * 
 * Expected orderData format:
 * {
 *    customerName: "John Doe",
 *    tableNumber: "T-04",
 *    items: [{ name: "Burger", quantity: 2, price: 10.00 }],
 *    totalAmount: 20.00
 * }
 * 
 * @param {Object} orderData - The raw data for the new order.
 * @returns {Object} The newly created order object.
 */
export const createOrder = (orderData) => {
    const orders = getOrders();

    // Assemble the complete order object
    const newOrder = {
        id: generateOrderId(),
        customerName: orderData.customerName || "Walk-in Customer",
        tableNumber: orderData.tableNumber || "Takeaway",
        items: orderData.items || [],
        totalAmount: orderData.totalAmount || 0,
        status: "pending", // Workflow starts here
        timestamp: new Date().toISOString()
    };

    // Add to the list and save
    orders.push(newOrder);
    saveOrdersToStorage(orders);

    console.log(`Order ${newOrder.id} created successfully.`);
    return newOrder;
};

/**
 * Finds a specific order by its unique ID.
 * @param {string} orderId - The ID of the order to find.
 * @returns {Object|null} The order object, or null if not found.
 */
export const getOrderById = (orderId) => {
    const orders = getOrders();
    const foundOrder = orders.find(order => order.id === orderId);
    return foundOrder || null;
};

/**
 * Updates the workflow status of an existing order.
 * Valid statuses: 'pending', 'accepted', 'preparing', 'ready', 'served', 'completed'
 * 
 * @param {string} orderId - The ID of the order to update.
 * @param {string} newStatus - The new status to apply.
 */
export const updateOrderStatus = (orderId, newStatus) => {
    const orders = getOrders();
    const orderIndex = orders.findIndex(order => order.id === orderId);

    if (orderIndex === -1) {
        console.error(`Cannot update: Order ${orderId} not found.`);
        return;
    }

    // Update the status and save
    orders[orderIndex].status = newStatus;
    saveOrdersToStorage(orders);
    console.log(`Order ${orderId} status updated to: ${newStatus}`);
};

/**
 * Deletes an order permanently from the database.
 * @param {string} orderId - The ID of the order to delete.
 */
export const deleteOrder = (orderId) => {
    const orders = getOrders();
    
    // Filter out the order that matches the ID
    const updatedOrders = orders.filter(order => order.id !== orderId);
    
    // Save the new array back to storage
    saveOrdersToStorage(updatedOrders);
    console.log(`Order ${orderId} has been deleted.`);
};

/**
 * ==========================================
 * Advanced Analytics & Filtering 
 * ==========================================
 */

/**
 * Calculates the total revenue of the restaurant.
 * Note: Only calculates revenue for orders that are 'completed' or 'served'.
 * @returns {number} The total revenue sum.
 */
export const calculateTotalRevenue = () => {
    const orders = getOrders();
    
    const total = orders.reduce((sum, order) => {
        // Only count money for food that actually reached the customer
        if (order.status === 'completed' || order.status === 'served') {
            // Ensure the amount is treated as a float/number
            const amount = parseFloat(order.totalAmount) || 0;
            return sum + amount;
        }
        return sum;
    }, 0);

    return total;
};

/**
 * Retrieves all orders that are currently waiting for kitchen attention.
 * @returns {Array} List of pending orders.
 */
export const getPendingOrders = () => {
    const orders = getOrders();
    return orders.filter(order => order.status === 'pending');
};

/**
 * Retrieves all orders that have finished the entire lifecycle.
 * @returns {Array} List of completed orders.
 */
export const getCompletedOrders = () => {
    const orders = getOrders();
    return orders.filter(order => order.status === 'completed');
};