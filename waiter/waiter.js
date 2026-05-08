/**
 * Tadka Pickles CRM - Waiter Dashboard Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Session Auth ---
    const activeRole = localStorage.getItem('tp_crm_active_role');
    const activeUser = localStorage.getItem('tp_crm_active_user');

    if (activeRole !== 'waiter') {
        alert('Unauthorized access. Redirecting to login.');
        window.location.href = '../login/login.html';
        return;
    }

    document.getElementById('profileName').textContent = activeUser || 'Service Staff';

    // --- 2. DOM Elements ---
    const orderGrid = document.getElementById('orderGrid');
    const tableGrid = document.getElementById('tableGrid');
    const navItems = document.querySelectorAll('.nav-item');
    const viewSections = document.querySelectorAll('.view-section');
    
    // KPIs
    const kpiReady = document.getElementById('kpiReady');
    const kpiServed = document.getElementById('kpiServed');
    const kpiTables = document.getElementById('kpiTables');
    const sidebarReadyCount = document.getElementById('sidebarReadyCount');

    // Notifications
    const notifToggle = document.getElementById('notifToggle');
    const notifPanel = document.getElementById('notifPanel');
    const notifList = document.getElementById('notifList');
    const notifBadge = document.getElementById('notifBadge');
    const clearNotifsBtn = document.getElementById('clearNotifs');

    // Total Tables Setup (Fixed for the restaurant)
    const TOTAL_TABLES = 12;

    // --- 3. Data Fetching & Core Logic ---
    
    function getOrders() {
        return JSON.parse(localStorage.getItem('restaurant_orders')) || [];
    }

    function saveOrders(orders) {
        localStorage.setItem('restaurant_orders', JSON.stringify(orders));
        renderAll();
    }

    function formatTime(isoString) {
        if (!isoString) return 'Just now';
        return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // --- 4. Render Functions ---
    function renderAnalytics() {
            const orders = getOrders();
            
            // 1. Calculate KPIs
            let totalRevenue = 0;
            let pendingCount = 0;
            const uniqueCustomers = new Set();

            orders.forEach(order => {
                totalRevenue += order.grandTotal || 0;
                
                if (order.status === 'pending' || order.status === 'preparing') {
                    pendingCount++;
                }

                if (order.customer && order.customer !== 'Takeaway') {
                    uniqueCustomers.add(order.customer);
                }
            });

            // Update KPI UI
            kpiRevenue.textContent = `$${totalRevenue.toFixed(2)}`;
            kpiOrders.textContent = orders.length;
            kpiPending.textContent = pendingCount;
            kpiCustomers.textContent = uniqueCustomers.size;

            // 2. Process Popular Items
            processPopularItems(orders);

            // 🔥 STEP 9 (ADDED)
            const unsold = getUnsoldItems(orders);
            console.log("Unsold Items:", unsold);

            // 3. Render Table
            renderTable(orders);

            // 4. Render Simulated Chart
            renderCSSChart(totalRevenue);

            // 🔥 STEP 10 (ADDED)
            renderDailyData(orders);
            renderMonthlyData(orders);
    }
    function renderAll() {
        const orders = getOrders();
        
        // Filter relevant orders for waiters
        const readyOrders = orders.filter(o => o.status === 'ready');
        const servedOrders = orders.filter(o => o.status === 'served');
        
        // Calculate Occupied Tables (Any order that is pending, preparing, ready, or served, AND has a valid table)
        const activeTableOrders = orders.filter(o => 
            o.table && o.table !== 'N/A' && o.table !== 'Takeaway' && o.status !== 'completed'
        );
        const occupiedTableNumbers = [...new Set(activeTableOrders.map(o => o.table))];

        // Update KPIs
        kpiReady.textContent = readyOrders.length;
        sidebarReadyCount.textContent = readyOrders.length;
        kpiServed.textContent = servedOrders.length;
        kpiTables.textContent = `${TOTAL_TABLES - occupiedTableNumbers.length} / ${TOTAL_TABLES}`;

        // Update Notifications if new ready orders exist
        updateNotifications(readyOrders);

        // Render Views
        renderOrderCards([...readyOrders, ...servedOrders]);
        renderTableGrid(activeTableOrders);
    }

    function renderOrderCards(displayOrders) {
        orderGrid.innerHTML = '';

        if (displayOrders.length === 0) {
            orderGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px;">No food is waiting to be served.</p>`;
            return;
        }

        // Sort: Ready orders first, then served.
        displayOrders.sort((a, b) => {
            if (a.status === 'ready' && b.status !== 'ready') return -1;
            if (a.status !== 'ready' && b.status === 'ready') return 1;
            return 0;
        });

        displayOrders.forEach(order => {
            const isReady = order.status === 'ready';
            const accentClass = isReady ? 'accent-ready' : 'accent-served';
            const btnClass = isReady ? 'btn-serve' : 'btn-complete';
            const btnText = isReady ? '<i class="fa-solid fa-hand-holding-hand"></i> Mark as Served' : '<i class="fa-solid fa-flag-checkered"></i> Complete & Clear Table';
            const nextStatus = isReady ? 'served' : 'completed';

            const itemsHTML = order.items.map(item => `
                <div class="item-row">
                    <span><span class="item-qty">${item.qty || 1}x</span> ${item.name || "Item"}</span>
                </div>
            `).join('');

            const card = document.createElement('div');
            card.className = 'order-card';
            card.innerHTML = `
                <div class="card-accent ${accentClass}"></div>
                <div class="card-header">
                    <span class="table-badge"><i class="fa-solid fa-chair"></i> ${order.table}</span>
                    <span class="order-time"><i class="fa-regular fa-clock"></i> ${formatTime(order.createdAt || order.timestamp)}</span>
                </div>
                <div class="customer-info">${order.customer?.name || "Online Customer"}
                    Order for: <span></span> (#${order.id})
                </div>
                <div class="order-items">
                    ${itemsHTML}
                </div>
                <button class="action-btn ${btnClass}" onclick="updateOrderStatus('${order.id}', '${nextStatus}')">
                    ${btnText}
                </button>
            `;
            orderGrid.appendChild(card);
        });
    }
    function renderDailyData(orders) {

        const daily = groupByDay(orders);

        const container = document.getElementById("dailyAnalytics");

        container.innerHTML = Object.entries(daily).map(([date, data]) => `

            <div style="margin-bottom:10px">
            📅 ${date} → ₹${data.revenue} (${data.orders} orders)
            </div>

        `).join('');
    }
    function renderMonthlyData(orders) {

        const monthly = groupByMonth(orders);

        console.log("Monthly:", monthly);

    }


    function renderTableGrid(activeTableOrders) {
        tableGrid.innerHTML = '';

        // Generate 12 static tables
        for (let i = 1; i <= TOTAL_TABLES; i++) {
            const tableNum = `T-${i.toString().padStart(2, '0')}`;
            
            // Check if this table has an active order
            const tableOrder = activeTableOrders.find(o => o.table === tableNum);
            
            let statusClass = 'table-available';
            let statusText = 'Available';

            if (tableOrder) {
                if (tableOrder.status === 'ready') {
                    statusClass = 'table-action'; // Needs waiter attention
                    statusText = 'Food Ready';
                } else {
                    statusClass = 'table-occupied'; // Just sitting/eating
                    statusText = 'Occupied';
                }
            }

            const card = document.createElement('div');
            card.className = `table-card ${statusClass}`;
            card.innerHTML = `
                <h3>${tableNum}</h3>
                <span class="table-status">${statusText}</span>
            `;
            tableGrid.appendChild(card);
        }
    }

    function updateNotifications(readyOrders) {
        // Simple notification logic: Show a dot if there are ready orders
        if (readyOrders.length > 0) {
            notifBadge.style.display = 'block';
            notifList.innerHTML = readyOrders.map(o => `
                <div class="notif-item">
                    <strong>Table ${o.table}</strong>'s food is ready to serve.
                    <span class="notif-time">${formatTime(o.timestamp)}</span>
                </div>
            `).join('');
        } else {
            notifBadge.style.display = 'none';
            notifList.innerHTML = `<div class="notif-item" style="text-align:center; color: #666;">No new notifications</div>`;
        }
    }

    // --- 5. Global Functions (Accessible from inline HTML) ---
    
    window.updateOrderStatus = function(orderId, newStatus) {
        let orders = getOrders();
        const orderIndex = orders.findIndex(o => o.id === orderId);
        
        if (orderIndex > -1) {
            orders[orderIndex].status = newStatus;
            saveOrders(orders); // Triggers re-render across all views
        }
    };

    // --- 6. Event Listeners ---

    // View Switching
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = item.getAttribute('data-view');
            if (targetView === 'dashboard') return; // Dashboard is just an overview tag here
            
            // Update Nav UI
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update Sections
            viewSections.forEach(sec => sec.classList.remove('active'));
            document.getElementById(`view-${targetView}`).classList.add('active');

            // Close mobile menu
            if (window.innerWidth <= 1024) {
                document.getElementById('sidebar').classList.remove('open');
            }
        });
    });

    // Mobile Toggle
    document.getElementById('mobileToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
    });

    // Notifications Toggle
    notifToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPanel.classList.toggle('show');
    });

    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
        if (!notifPanel.contains(e.target) && !notifToggle.contains(e.target)) {
            notifPanel.classList.remove('show');
        }
    });

    // Clear notifications manually
    clearNotifsBtn.addEventListener('click', () => {
        notifBadge.style.display = 'none';
        notifList.innerHTML = `<div class="notif-item" style="text-align:center; color: #666;">No new notifications</div>`;
        notifPanel.classList.remove('show');
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('tp_crm_active_role');
        localStorage.removeItem('tp_crm_active_user');
        window.location.href = '../login/login.html';
    });

    // --- 7. Initialization ---
    renderAll();

    // Listen for changes from the Chef panel in real-time
    window.addEventListener('storage', (e) => {
        if (e.key === 'restaurant_orders') {
            renderAll();
        }
    });
});