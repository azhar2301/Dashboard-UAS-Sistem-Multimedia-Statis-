document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Navigation Logic ---
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('page-title');

    // Function to handle navigation
    window.navigateTo = function(targetId) {
        // Update Sidebar Active State
        menuItems.forEach(item => {
            if(item.getAttribute('data-target') === targetId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Hide all sections
        sections.forEach(section => {
            section.classList.add('hidden');
        });

        // Show target section
        const targetSection = document.getElementById('view-' + targetId);
        if(targetSection) {
            targetSection.classList.remove('hidden');
        }

        // Update Title
        switch(targetId) {
            case 'dashboard': pageTitle.innerText = 'Dashboard Penjualan'; break;
            case 'produk': pageTitle.innerText = 'Katalog Elektronik'; break;
            case 'penjualan': pageTitle.innerText = 'Riwayat Penjualan'; break;
            case 'pelanggan': pageTitle.innerText = 'Data Pelanggan'; break;
            case 'pengaturan': pageTitle.innerText = 'Pengaturan Akun'; break;
        }
    }

    // Add click listeners to menu items
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('data-target');
            navigateTo(target);
        });
    });

    // --- 2. Chart Configurations ---
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Outfit', sans-serif";
    Chart.defaults.borderColor = '#334155';
    
    // --- Sales Trend (Line Chart) - DI ATAS ---
    const ctxTrend = document.getElementById('salesTrendChart').getContext('2d');
    let gradientTrend = ctxTrend.createLinearGradient(0, 0, 0, 400);
    gradientTrend.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
    gradientTrend.addColorStop(1, 'rgba(59, 130, 246, 0.0)');

    new Chart(ctxTrend, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
            datasets: [{
                label: 'Pendapatan (Juta IDR)',
                data: [25, 32, 28, 40, 38, 45, 50, 58, 65, 70, 75, 85],
                borderColor: '#3b82f6',
                backgroundColor: gradientTrend,
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#6366f1',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#6366f1',
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { 
                legend: { 
                    display: false 
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                    titleColor: '#f8fafc',
                    bodyColor: '#f8fafc',
                    borderColor: '#334155',
                    borderWidth: 1
                }
            },
            scales: {
                y: { 
                    beginAtZero: true, 
                    grid: { 
                        color: '#334155', 
                        borderDash: [5, 5] 
                    },
                    ticks: {
                        callback: function(value) {
                            return 'Rp ' + value + 'jt';
                        }
                    }
                },
                x: { 
                    grid: { 
                        display: false 
                    } 
                }
            },
            interaction: {
                intersect: false,
                mode: 'nearest'
            }
        }
    });

    // --- Category Performance (Bar Chart) - DI BAWAH KIRI ---
    const ctxCategory = document.getElementById('categoryPerformanceChart').getContext('2d');
    new Chart(ctxCategory, {
        type: 'bar',
        data: {
            labels: ['Smartphone', 'Laptop', 'TV & Monitor', 'Audio', 'Aksesoris'],
            datasets: [{
                label: 'Unit Terjual',
                data: [850, 420, 320, 280, 278],
                backgroundColor: [
                    '#ef4444',      // Smartphone - Red
                    '#3b82f6',      // Laptop - Blue
                    '#10b981',      // TV & Monitor - Green
                    '#f59e0b',      // Audio - Yellow
                    '#8b5cf6'       // Aksesoris - Purple
                ],
                borderRadius: 8,
                borderWidth: 0,
                hoverBackgroundColor: [
                    '#dc2626',
                    '#2563eb',
                    '#059669',
                    '#d97706',
                    '#7c3aed'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { 
                legend: { 
                    display: false 
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                    titleColor: '#f8fafc',
                    bodyColor: '#f8fafc'
                }
            },
            scales: {
                y: { 
                    beginAtZero: true, 
                    grid: { 
                        color: '#334155', 
                        borderDash: [5, 5] 
                    },
                    ticks: {
                        callback: function(value) {
                            return value + ' unit';
                        }
                    }
                },
                x: { 
                    grid: { 
                        display: false 
                    } 
                }
            }
        }
    });

    // --- Brand Distribution (Doughnut Chart) - DI BAWAH KANAN ---
    // Warna Apple diubah menjadi lebih terang agar kontras dengan background
    const ctxBrand = document.getElementById('brandChart').getContext('2d');
    new Chart(ctxBrand, {
        type: 'doughnut',
        data: {
            labels: ['Samsung', 'Apple', 'Xiaomi', 'Sony', 'LG', 'Lainnya'],
            datasets: [{
                data: [30, 25, 20, 12, 8, 5],
                backgroundColor: [
                    '#6366f1',      // Samsung - Indigo
                    '#f8fafc',      // Apple - Putih (diubah dari #1e293b yang gelap)
                    '#ef4444',      // Xiaomi - Red
                    '#3b82f6',      // Sony - Blue
                    '#ec4899',      // LG - Pink
                    '#94a3b8'       // Lainnya - Gray
                ],
                borderWidth: 0,
                hoverOffset: 10,
                hoverBackgroundColor: [
                    '#4f46e5',
                    '#e2e8f0',
                    '#dc2626',
                    '#2563eb',
                    '#db2777',
                    '#64748b'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { 
                    position: 'bottom', 
                    labels: { 
                        padding: 20, 
                        usePointStyle: true,
                        color: '#94a3b8',
                        font: {
                            size: 11
                        }
                    } 
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                    titleColor: '#f8fafc',
                    bodyColor: '#f8fafc',
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            },
            cutout: '65%',
            elements: {
                arc: {
                    borderWidth: 2,
                    borderColor: 'var(--bg-card)'
                }
            }
        }
    });

    // --- 3. Data Population ---

    const recentOrders = [
        { id: '#ORD-7782', customer: 'Ahmad Rizki', product: 'Samsung Galaxy S24', category: 'Smartphone', date: '05 Jan 2026', status: 'Shipped', amount: 'Rp 12.500.000' },
        { id: '#ORD-7781', customer: 'Sari Dewi', product: 'MacBook Air M2', category: 'Laptop', date: '05 Jan 2026', status: 'Processing', amount: 'Rp 18.900.000' },
        { id: '#ORD-7780', customer: 'Budi Pratama', product: 'Sony Bravia 55"', category: 'TV', date: '04 Jan 2026', status: 'Completed', amount: 'Rp 9.750.000' },
        { id: '#ORD-7779', customer: 'Dian Sastro', product: 'AirPods Pro', category: 'Audio', date: '04 Jan 2026', status: 'Completed', amount: 'Rp 3.500.000' },
        { id: '#ORD-7778', customer: 'Joko Anwar', product: 'Xiaomi Robot Vacuum', category: 'Home Appliance', date: '03 Jan 2026', status: 'Pending', amount: 'Rp 2.800.000' }
    ];

    // Populate Dashboard Table
    const tableBody = document.getElementById('recentOrdersBody');
    if (tableBody) {
        recentOrders.forEach(order => {
            const row = createOrderRow(order);
            tableBody.innerHTML += row;
        });
    }

    // Populate All Orders Table
    const allTableBody = document.getElementById('allOrdersBody');
    if (allTableBody) {
        const allOrders = [...recentOrders, ...recentOrders, ...recentOrders]; 
        allOrders.forEach((order, index) => {
            let modOrder = {...order};
            modOrder.id = order.id + '-' + index; 
            allTableBody.innerHTML += createOrderRow(modOrder, true);
        });
    }

    function createOrderRow(order, withAction = false) {
        let statusClass = '';
        if(order.status === 'Completed') statusClass = 'status-completed';
        else if(order.status === 'Pending') statusClass = 'status-pending';
        else if(order.status === 'Shipped') statusClass = 'status-shipped';
        else if(order.status === 'Processing') statusClass = 'status-processing';
        else statusClass = 'status-cancelled';

        let actionBtn = withAction ? `<td><button class="btn-primary" style="padding: 2px 8px; font-size: 0.8rem;">Detail</button></td>` : '';

        return `
            <tr>
                <td>${order.id}</td>
                <td><div style="font-weight: 500; color: #f8fafc;">${order.customer}</div></td>
                <td>${order.product}</td>
                <td><span style="font-weight: 600;">${order.category}</span></td>
                <td>${order.date}</td>
                <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                <td style="font-weight: 600; color: #f8fafc;">${order.amount}</td>
                ${actionBtn}
            </tr>
        `;
    }

    // --- 4. Products Data ---
    const products = [
        { name: 'Samsung Galaxy S24', brand: 'Samsung', price: 'Rp 12.500.000', stock: 42, icon: 'fa-mobile-screen', color: 'bg-indigo' },
        { name: 'MacBook Air M2', brand: 'Apple', price: 'Rp 18.900.000', stock: 15, icon: 'fa-laptop', color: 'bg-slate' },
        { name: 'Sony Bravia 55" 4K', brand: 'Sony', price: 'Rp 9.750.000', stock: 8, icon: 'fa-tv', color: 'bg-blue' },
        { name: 'Xiaomi Robot Vacuum', brand: 'Xiaomi', price: 'Rp 2.800.000', stock: 25, icon: 'fa-robot', color: 'bg-red' },
        { name: 'AirPods Pro 2', brand: 'Apple', price: 'Rp 3.500.000', stock: 100, icon: 'fa-headphones', color: 'bg-gray' },
        { name: 'LG OLED 65"', brand: 'LG', price: 'Rp 15.200.000', stock: 5, icon: 'fa-desktop', color: 'bg-purple' },
        { name: 'Samsung QLED 75"', brand: 'Samsung', price: 'Rp 22.000.000', stock: 3, icon: 'fa-tv', color: 'bg-indigo' },
        { name: 'iPad Pro 12.9"', brand: 'Apple', price: 'Rp 16.500.000', stock: 18, icon: 'fa-tablet-screen', color: 'bg-slate' },
    ];

    const productGrid = document.getElementById('productGrid');
    if(productGrid) {
        products.forEach(prod => {
            let stockColor = prod.stock > 10 ? 'var(--success)' : (prod.stock > 0 ? 'var(--warning)' : 'var(--danger)');
            let stockText = prod.stock > 0 ? `${prod.stock} Stok Tersedia` : 'Stok Habis';

            const card = `
                <div class="card product-card">
                    <div class="product-image">
                        <span class="brand-badge">${prod.brand}</span>
                        <i class="fa-solid ${prod.icon} fa-2x"></i>
                    </div>
                    <div class="product-info">
                        <h3>${prod.name}</h3>
                        <div class="product-meta">
                            <span class="product-price">${prod.price}</span>
                            <span class="stock-info" style="color:${stockColor}">${stockText}</span>
                        </div>
                    </div>
                </div>
            `;
            productGrid.innerHTML += card;
        });
    }

    // --- 5. Resize Charts on Window Resize ---
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // Trigger re-render of all charts
            if (window.myLineChart) window.myLineChart.resize();
            if (window.myBarChart) window.myBarChart.resize();
            if (window.myDoughnutChart) window.myDoughnutChart.resize();
        }, 250);
    });

});