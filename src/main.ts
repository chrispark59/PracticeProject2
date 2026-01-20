// TE Portfolio - Main entry point

import { renderNav } from './components/nav';
import { renderProjectGrid } from './components/project-grid';
import { renderAbout } from './components/about';

const app = document.getElementById('app');

if (app) {
    // Render navigation
    renderNav(app);

    // Create main content area
    const main = document.createElement('main');
    main.className = 'main-content';
    app.appendChild(main);

    // Render project grid (visible by default)
    const projectGrid = renderProjectGrid(main);

    // Render about section (hidden by default)
    const aboutSection = renderAbout(main);

    // Simple section visibility toggle (to be expanded in US-009)
    function showSection(sectionId: string): void {
        // Hide all sections
        projectGrid.style.display = 'none';
        aboutSection.classList.remove('section-visible');

        // Show requested section
        if (sectionId === 'projects') {
            projectGrid.style.display = 'block';
        } else if (sectionId === 'about') {
            aboutSection.classList.add('section-visible');
        }
    }

    // Handle nav link clicks
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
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
        logo.addEventListener('click', () => {
            showSection('projects');
        });
    }
}
