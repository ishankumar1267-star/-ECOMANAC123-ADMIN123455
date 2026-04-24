/**
 * Common JavaScript for Eco Manav Admin Panel
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Mobile Sidebar Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (mobileToggle && sidebar && overlay) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.add('open');
            overlay.classList.add('active');
        });
        
        overlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
        });
    }

    // 3. Auto-Highlight Active Navigation Link
    const currentPath = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    
    navItems.forEach(item => {
        const itemHref = item.getAttribute('href');
        // Check if the current path matches the href (fallback to index.html if empty)
        if (itemHref === currentPath || (currentPath === '' && itemHref === 'index.html')) {
            // Remove active class from all items first
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to current item
            item.classList.add('active');
        }
    });
});

/**
 * Global Utility: Show Toast Notification
 * @param {string} message - The message to display
 * @param {string} type - 'success' or 'error'
 */
function showToast(message, type = 'success') {
    // Check if toast container exists, if not create it
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'error' : ''}`;
    
    // Icon based on type
    const iconName = type === 'error' ? 'alert-circle' : 'check-circle';
    
    toast.innerHTML = `
        <i data-lucide="${iconName}" style="color: ${type === 'error' ? 'var(--admin-danger)' : 'var(--admin-green)'}"></i>
        <div>${message}</div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Initialize the icon for the new toast
    if (typeof lucide !== 'undefined') {
        lucide.createIcons({ root: toast });
    }

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease-out reverse';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
