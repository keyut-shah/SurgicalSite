class Header extends HTMLElement {
    connectedCallback() {
        const currentPath = window.location.pathname;
        // Normalize path handling for local file system vs server
        const isHome = currentPath.endsWith('index.html') || currentPath.endsWith('/') || currentPath.endsWith('appDummy/');
        const prefix = isHome ? '' : '../';

        // Helper to check active state
        const isActive = (path) => {
            if (path === 'index.html' && isHome) return 'active';
            if (currentPath.includes(path)) return 'active';
            return '';
        };

        this.innerHTML = `
            <header>
                <div class="container navbar">
                    <a href="${prefix}index.html" class="logo">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8"/><path d="M8 17h8"/><path d="M10 9h4"/></svg>
                        <span>Surgi<span style="color: var(--accent-color)">Tech</span></span>
                    </a>
                    <div class="mobile-toggle" id="mobile-toggle">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
                    </div>
                    <ul class="nav-links" id="nav-links">
                        <li><a href="${prefix}index.html" class="${isActive('index.html')}">Home</a></li>
                        <li><a href="${prefix}pages/about.html" class="${isActive('about.html')}">About Us</a></li>
                        <li><a href="${prefix}pages/products.html" class="${isActive('products.html')}">Products</a></li>
                        <li><a href="${prefix}pages/services.html" class="${isActive('services.html')}">Services</a></li>
                        <li><a href="${prefix}pages/testimonials.html" class="${isActive('testimonials.html')}">Testimonials</a></li>
                        <li><a href="${prefix}pages/faqs.html" class="${isActive('faqs.html')}">FAQs</a></li>
                        <li><a href="${prefix}pages/contact.html" class="${isActive('contact.html')}">Contact</a></li>
                    </ul>
                </div>
            </header>
        `;
    }
}

class Footer extends HTMLElement {
    connectedCallback() {
        const currentPath = window.location.pathname;
        const isHome = currentPath.endsWith('index.html') || currentPath.endsWith('/') || currentPath.endsWith('appDummy/');
        const prefix = isHome ? '' : '../';

        this.innerHTML = `
            <footer>
                <div class="container footer-grid">
                    <div class="footer-col">
                        <div class="logo" style="margin-bottom: 20px; color: white;">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8"/><path d="M8 17h8"/><path d="M10 9h4"/></svg>
                            <span>Surgi<span style="color: var(--accent-color)">Tech</span></span>
                        </div>
                        <p style="color: #94a3b8;">Precision-crafted surgical instruments for modern healthcare. Committed to excellence, durability, and innovation in every tool we manufacture.</p>
                    </div>
                    <div class="footer-col">
                        <h4>Company</h4>
                        <ul class="footer-links">
                            <li><a href="${prefix}pages/about.html">About Us</a></li>
                            <li><a href="${prefix}pages/services.html">Services</a></li>
                            <li><a href="${prefix}pages/testimonials.html">Testimonials</a></li>
                            <li><a href="${prefix}pages/contact.html">Contact Us</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Support</h4>
                        <ul class="footer-links">
                            <li><a href="${prefix}pages/faqs.html">FAQs</a></li>
                            <li><a href="${prefix}pages/products.html">Product Catalog</a></li>
                            <li><a href="${prefix}pages/contact.html">Get a Quote</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Get in Touch</h4>
                        <ul class="footer-links">
                            <li style="display: flex; gap: 10px; align-items: center;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                                info@surgitech.com
                            </li>
                            <li style="display: flex; gap: 10px; align-items: center;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                                +1 (555) 123-4567
                            </li>
                            <li style="margin-top: 20px;">
                                <a href="https://wa.me/1234567890" class="btn btn-whatsapp" target="_blank" style="width: 100%; justify-content: center;">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                                    WhatsApp Us
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; 2024 SurgiTech Instruments. All rights reserved. | ISO 13485 Certified</p>
                </div>
            </footer>
        `;
    }
}

customElements.define('header-component', Header);
customElements.define('footer-component', Footer);
