/**
 * Tadka Pickles CRM - Chef Dashboard Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================
    // 1. SESSION AUTHENTICATION
    // =========================

    const activeRole =
        localStorage.getItem('tp_crm_active_role');

    const activeUser =
        localStorage.getItem('tp_crm_active_user');

    if (activeRole !== 'chef') {

        alert(
            'Unauthorized access. Redirecting to login.'
        );

        window.location.href =
            '../login/login.html';

        return;
    }

    // =========================
    // 2. GREETING
    // =========================

    const greetingText =
        document.getElementById('greetingText');

    const profileName =
        document.getElementById('profileName');

    const timeOfDay =
        new Date().getHours() < 12
            ? 'Morning'
            : (
                new Date().getHours() < 18
                    ? 'Afternoon'
                    : 'Evening'
            );

    greetingText.textContent =
        `Good ${timeOfDay}, Chef`;

    profileName.textContent =
        activeUser || 'Chef Admin';

    // =========================
    // 3. DOM ELEMENTS
    // =========================

    const orderGrid =
        document.getElementById('orderGrid');

    const navItems =
        document.querySelectorAll('.nav-item');

    const currentViewTitle =
        document.getElementById('currentViewTitle');

    const refreshBtn =
        document.getElementById('refreshOrders');

    const logoutBtn =
        document.getElementById('logoutBtn');

    // COUNTS

    const countPending =
        document.getElementById('countPending');

    const countPreparing =
        document.getElementById('countPreparing');

    const countReady =
        document.getElementById('countReady');

    // MOBILE

    const mobileToggle =
        document.getElementById('mobileToggle');

    const sidebar =
        document.getElementById('sidebar');

    let currentFilter = 'all';

    // =========================
    // 4. FETCH ORDERS
    // =========================

    function getOrders() {

        return JSON.parse(
            localStorage.getItem('restaurant_orders')
        ) || [];
    }

    // =========================
    // 5. SAVE ORDERS
    // =========================

    function saveOrders(orders) {

        localStorage.setItem(
            'restaurant_orders',
            JSON.stringify(orders)
        );

        renderDashboard();
    }

    // =========================
    // 6. UPDATE COUNTS
    // =========================

    function updateSidebarCounts(orders) {

        countPending.textContent =
            orders.filter(
                o => o.status === 'pending'
            ).length;

        countPreparing.textContent =
            orders.filter(
                o => o.status === 'accepted'
            ).length;

        countReady.textContent =
            orders.filter(
                o => o.status === 'ready'
            ).length;
    }

    // =========================
    // 7. FORMAT TIME
    // =========================

    function formatTime(dateString) {

        if (!dateString) return '--';

        const date = new Date(dateString);

        return date.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // =========================
    // 8. RENDER DASHBOARD
    // =========================

    function renderDashboard() {

        const allOrders = getOrders();

        updateSidebarCounts(allOrders);

        let displayOrders = allOrders;

        // FILTERING

        if (currentFilter !== 'all') {

            displayOrders =
                allOrders.filter(
                    order =>
                        order.status === currentFilter
                );
        }

        // REMOVE COMPLETED ORDERS

        displayOrders =
            displayOrders.filter(
                order => order.status !== 'completed'
            );

        // CLEAR GRID

        orderGrid.innerHTML = '';

        // EMPTY STATE

        if (!displayOrders.length) {

            orderGrid.innerHTML = `
                <p
                    style="
                        color: var(--text-muted);
                        grid-column: 1/-1;
                        text-align: center;
                        padding: 40px;
                    "
                >
                    No orders found for this category.
                </p>
            `;

            return;
        }

        // RENDER EACH ORDER

        displayOrders.forEach(order => {

            // ITEMS HTML

            const itemsHTML =
                (order.items || []).map(item => `

                    <div class="item-row">

                        <span>

                        <span class="item-qty">
                            ${item.qty || item.quantity || 1}x
                        </span>

                        ${item.name || item.title || 'Unknown Item'}

                    </span>
                    </div>

                `).join('');

            // ACTION BUTTON

            let actionBtnHTML = '';

            if (order.status === 'pending') {

                actionBtnHTML = `
                    <button
                        class="action-btn btn-accept"
                        onclick="
                            updateOrderStatus(
                                '${order.id}',
                                'preparing'
                            )
                        "
                    >
                        Accept & Cook
                    </button>
                `;

            } else if (
                order.status === 'preparing'
            ) {

                actionBtnHTML = `
                    <button
                        class="action-btn btn-ready"
                        onclick="
                            updateOrderStatus(
                                '${order.id}',
                                'ready'
                            )
                        "
                    >
                        Mark Ready
                    </button>
                `;

            } else {

                actionBtnHTML = `
                    <span
                        style="
                            color: var(--status-ready);
                            font-size: 14px;
                        "
                    >
                        <i class="fa-solid fa-check"></i>
                        Waiting for Service
                    </span>
                `;
            }

            // CARD

            const card =
                document.createElement('div');

            card.className = 'order-card';

            card.innerHTML = `

                <div class="card-header">

                    <span class="order-id">
                        ${order.id}
                    </span>

                    <span class="order-time">

                        <i class="fa-regular fa-clock"></i>

                        ${formatTime(
                            order.createdAt ||
                            order.timestamp
                        )}

                    </span>

                </div>

                <div class="card-meta">

                    <div class="meta-item">

                        <i class="fa-solid fa-hashtag"></i>

                        Table:
                        ${order.table || 'Online'}

                    </div>

                    <div class="meta-item">

                        <i class="fa-solid fa-user"></i>

                        ${
                            order.customer?.name ||
                            order.customer ||
                            'Online Customer'
                        }

                    </div>

                    <div class="meta-item">

                        <i class="
                            fa-solid
                            fa-indian-rupee-sign
                        "></i>

                        ₹${order.grandTotal || 0}

                    </div>

                </div>

                <div class="order-items">

                    ${itemsHTML}

                </div>

                <div class="card-actions">

                    <span
                        class="
                            status-indicator
                            status-${order.status}
                        "
                    >
                        ${order.status}
                    </span>

                    ${actionBtnHTML}

                </div>
            `;

            orderGrid.appendChild(card);
        });
    }

    // =========================
    // 9. UPDATE STATUS
    // =========================

    window.updateOrderStatus =
        function(orderId, newStatus) {

            let orders = getOrders();

            const orderIndex =
                orders.findIndex(
                    o => o.id === orderId
                );

            if (orderIndex > -1) {

                orders[orderIndex].status =
                    newStatus;

                saveOrders(orders);
            }
        };

    // =========================
    // 10. SIDEBAR FILTERS
    // =========================

    navItems.forEach(item => {

        item.addEventListener('click', e => {

            e.preventDefault();

            // ACTIVE UI

            navItems.forEach(nav =>
                nav.classList.remove('active')
            );

            item.classList.add('active');

            // FILTER

            currentFilter =
                item.getAttribute('data-filter');

            currentViewTitle.textContent =
                item.querySelector('span')
                    .textContent;

            renderDashboard();

            // MOBILE CLOSE

            if (window.innerWidth <= 1024) {

                sidebar.classList.remove('open');
            }
        });
    });

    // =========================
    // 11. REFRESH BUTTON
    // =========================

    refreshBtn.addEventListener('click', () => {

        refreshBtn.querySelector('i')
            .style.transform =
                'rotate(180deg)';

        setTimeout(() => {

            refreshBtn.querySelector('i')
                .style.transform = 'rotate(0deg)';

        }, 300);

        renderDashboard();
    });

    // =========================
    // 12. LOGOUT
    // =========================

    logoutBtn.addEventListener('click', () => {

        localStorage.removeItem(
            'tp_crm_active_role'
        );

        localStorage.removeItem(
            'tp_crm_active_user'
        );

        window.location.href =
            '../login/login.html';
    });

    // =========================
    // 13. MOBILE SIDEBAR
    // =========================

    mobileToggle.addEventListener('click', () => {

        sidebar.classList.toggle('open');
    });

    // =========================
    // 14. INITIAL RENDER
    // =========================

    renderDashboard();

    // =========================
    // 15. REAL-TIME STORAGE LISTENER
    // =========================

    window.addEventListener('storage', e => {

        if (e.key === 'restaurant_orders') {

            renderDashboard();
        }
    });

    // =========================
    // 16. AUTO REFRESH
    // =========================

    // setInterval(renderDashboard, 3000);
});