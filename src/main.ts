// TE Portfolio - Main entry point

import { renderNav } from './components/nav';
import { renderProjectGrid } from './components/project-grid';
import { renderAbout } from './components/about';
import { renderContact } from './components/contact';

const app = document.getElementById('app');

if (app) {
    // Render navigation
    renderNav(app);

    // Create main content area
    const main = document.createElement('main');
    main.className = 'main-content';
    app.appendChild(main);

    // Render all sections
    const projectGrid = renderProjectGrid(main);
    const aboutSection = renderAbout(main);
    const contactSection = renderContact(main);

    // Create footer
    const footer = document.createElement('footer');
    footer.className = 'footer';
    footer.textContent = `© ${new Date().getFullYear()}`;
    app.appendChild(footer);

    // Section visibility management
    function showSection(sectionId: string): void {
        // Hide all sections
        projectGrid.classList.remove('section-visible');
        aboutSection.classList.remove('section-visible');
        contactSection.classList.remove('section-visible');

        // Update nav link active states
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${sectionId}`) {
                link.classList.add('active');
            }
        });

        // Show requested section
        if (sectionId === 'projects' || sectionId === '') {
            projectGrid.classList.add('section-visible');
            projectGrid.style.display = 'block';
            aboutSection.style.display = 'none';
            contactSection.style.display = 'none';
        } else if (sectionId === 'about') {
            aboutSection.classList.add('section-visible');
            aboutSection.style.display = 'block';
            projectGrid.style.display = 'none';
            contactSection.style.display = 'none';
        } else if (sectionId === 'contact') {
            contactSection.classList.add('section-visible');
            contactSection.style.display = 'block';
            projectGrid.style.display = 'none';
            aboutSection.style.display = 'none';
        }

        // Update URL hash without scrolling
        if (sectionId && sectionId !== 'projects') {
            history.pushState(null, '', `#${sectionId}`);
        } else {
            history.pushState(null, '', window.location.pathname);
        }
    }

    // Handle nav link clicks
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
            if (href) {
                const sectionId = href.replace('#', '');
                showSection(sectionId);
            }
        });
    });

    // Handle logo click (show projects)
    const logo = document.querySelector('.nav-logo');
    if (logo) {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('projects');
        });
    }

    // Handle browser back/forward
    window.addEventListener('popstate', () => {
        const hash = window.location.hash.replace('#', '');
        showSection(hash || 'projects');
    });

    // Load correct section based on URL hash on page load
    const initialHash = window.location.hash.replace('#', '');
    showSection(initialHash || 'projects');
}
