/**
 * Tadka Pickles CRM - Manager Analytics Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Session Authentication ---
    const activeRole = localStorage.getItem('tp_crm_active_role');
    const activeUser = localStorage.getItem('tp_crm_active_user');

    if (activeRole !== 'manager') {
        alert('Access Denied. Manager level clearance required.');
        window.location.href = '../login/login.html';
        return;
    }

    // Set Date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString(undefined, options);

    // --- 2. DOM Elements ---
    const kpiRevenue = document.getElementById('kpiRevenue');
    const kpiOrders = document.getElementById('kpiOrders');
    const kpiPending = document.getElementById('kpiPending');
    const kpiCustomers = document.getElementById('kpiCustomers');
    
    const revenueChart = document.getElementById('revenueChart');
    const popularItemsList = document.getElementById('popularItemsList');
    const ordersTableBody = document.getElementById('ordersTableBody');

    // --- 3. Data Fetching ---
    function getOrders() {
        return JSON.parse(localStorage.getItem('restaurant_orders')) || [];
    }

    // Helper: Convert string like "$34.50" to float 34.50
    function parseCurrency(str) {
        if (!str) return 0;
        return parseFloat(str.replace(/[^0-9.-]+/g, ""));
    }

    function formatTime(isoString) {
        if (!isoString) return 'Just now';
        return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // --- 4. Core Analytics Logic ---

    function renderAnalytics() {
        const orders = getOrders();
        
        // 1. Calculate KPIs
        let totalRevenue = 0;
        let pendingCount = 0;
        const uniqueCustomers = new Set();

        orders.forEach(order => {
            // Sum revenue (We include all orders that aren't cancelled, assuming no cancellation state yet)
            totalRevenue += order.grandTotal || 0;
            
            // Count pending/preparing for kitchen load
            if (order.status === 'pending' || order.status === 'preparing') {
                pendingCount++;
            }

            // Track unique customers (by name for this demo, usually by ID/Phone)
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

        // 3. Render Table
        renderTable(orders);

        // 4. Render Simulated Chart
        renderCSSChart(totalRevenue);
    }

    function processPopularItems(orders) {
        const itemTally = {};

        // Aggregate quantities
        orders.forEach(order => {
            if(order.items) {
                order.items.forEach(item => {
                    if (itemTally[item.name]) {
                        itemTally[item.name] += item.qty;
                    } else {
                        itemTally[item.name] = item.qty;
                    }
                });
            }
        });

        // Convert to array and sort by quantity descending
        const sortedItems = Object.keys(itemTally).map(key => {
            return { name: key, qty: itemTally[key] };
        }).sort((a, b) => b.qty - a.qty).slice(0, 5); // Get top 5

        // Render UI
        popularItemsList.innerHTML = '';
        if (sortedItems.length === 0) {
            popularItemsList.innerHTML = '<p style="color: var(--text-muted); font-size: 14px;">No items sold yet.</p>';
            return;
        }

        const maxQty = sortedItems[0].qty; // Use highest for percentage calculation

        sortedItems.forEach(item => {
            const percentage = (item.qty / maxQty) * 100;
            const html = `
                <div class="pop-item">
                    <div class="pop-item-header">
                        <span class="pop-item-name">${item.name}</span>
                        <span class="pop-item-qty">${item.qty} Orders</span>
                    </div>
                    <div class="progress-track">
                        <!-- Inline style for dynamic width -->
                        <div class="progress-fill" style="width: 0%"></div> 
                    </div>
                </div>
            `;
            popularItemsList.insertAdjacentHTML('beforeend', html);
        });

        // Animate progress bars after a slight delay
        setTimeout(() => {
            const bars = popularItemsList.querySelectorAll('.progress-fill');
            bars.forEach((bar, index) => {
                const percentage = (sortedItems[index].qty / maxQty) * 100;
                bar.style.width = `${percentage}%`;
            });
        }, 100);
    }

    function renderTable(orders) {
        ordersTableBody.innerHTML = '';

        if (orders.length === 0) {
            ordersTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No orders in the system.</td></tr>`;
            return;
        }

        // Sort orders newest first
        const sortedOrders = [...orders].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        
        // Show only last 10 for dashboard
        const recentOrders = sortedOrders.slice(0, 10);

        recentOrders.forEach(order => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${order.id}</strong></td>
                <td>${order.customer}</td>
                <td>${order.table || 'N/A'}</td>
                <td>${formatTime(order.createdAt || order.timestamp)}</td>
                <td class="amount-text">${order.grandTotal}</td>
                <td><span class="status-pill pill-${order.status}">${order.status}</span></td>
            `;
            ordersTableBody.appendChild(tr);
        });
    }
    function groupByDay(orders) {

        const daily = {};

        orders.forEach(order => {

            const date = new Date(order.createdAt).toLocaleDateString();

            if (!daily[date]) {
            daily[date] = {
                revenue: 0,
                orders: 0
            };
            }

            daily[date].revenue += order.grandTotal || 0;
            daily[date].orders += 1;

        });

        return daily;
    }
    function groupByMonth(orders) {

        const monthly = {};

        orders.forEach(order => {

            const date = new Date(order.createdAt);
            const key = `${date.getFullYear()}-${date.getMonth()+1}`;

            if (!monthly[key]) {
            monthly[key] = {
                revenue: 0,
                orders: 0
            };
            }

            monthly[key].revenue += order.grandTotal || 0;
            monthly[key].orders += 1;

        });

        return monthly;
    }
    function groupByMonth(orders) {

        const monthly = {};

        orders.forEach(order => {

            const date = new Date(order.createdAt);
            const key = `${date.getFullYear()}-${date.getMonth()+1}`;

            if (!monthly[key]) {
            monthly[key] = {
                revenue: 0,
                orders: 0
            };
            }

            monthly[key].revenue += order.grandTotal || 0;
            monthly[key].orders += 1;

        });

        return monthly;
    }
    //for unsold items
    function getUnsoldItems(orders) {

        const sold = new Set();

        orders.forEach(order => {
            order.items?.forEach(item => {
            sold.add(item.name);
            });
        });

        return MENU_ITEMS.filter(item => !sold.has(item));
    }

    function renderCSSChart(realTotal) {
        revenueChart.innerHTML = '';
        
        // Since we don't have historical days in the localstorage yet, 
        // we will simulate an hourly trend that culminates in the real total.
        const hours = ['12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM (Now)'];
        
        // Generate pseudo-random data for previous hours to make chart look alive
        const chartData = hours.map((hour, index) => {
            if (index === hours.length - 1) {
                // Last bar represents a fraction of today's real total
                return { label: hour, value: realTotal * 0.4 }; 
            }
            return { label: hour, value: Math.floor(Math.random() * (realTotal * 0.5)) + 10 };
        });

        const maxValue = Math.max(...chartData.map(d => d.value), 100); // Minimum scale of 100

        chartData.forEach(data => {
            const heightPct = (data.value / maxValue) * 100;
            
            const col = document.createElement('div');
            col.className = 'chart-col';
            col.innerHTML = `
                <div class="bar-wrapper">
                    <div class="bar" style="height: 0%">
                        <div class="bar-tooltip">$${data.value.toFixed(2)}</div>
                    </div>
                </div>
                <span class="chart-label">${data.label}</span>
            `;
            revenueChart.appendChild(col);

            // Animate bar
            setTimeout(() => {
                col.querySelector('.bar').style.height = `${heightPct}%`;
            }, 200);
        });
    }

    // --- 5. Event Listeners ---

    // Mobile Sidebar Toggle
    document.getElementById('mobileToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('tp_crm_active_role');
        localStorage.removeItem('tp_crm_active_user');
        window.location.href = '../login/login.html';
    });

    // --- 6. Initialization ---
    renderAnalytics();

    // Listen for real-time updates from Chef/Waiter panels
    window.addEventListener('storage', (e) => {
        if (e.key === 'restaurant_orders') {
            renderAnalytics();
        }
    });

});