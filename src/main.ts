// TE Portfolio - Main entry point

import { renderNav } from './components/nav';

const app = document.getElementById('app');

if (app) {
    // Render navigation
    renderNav(app);

    // Create main content area
    const main = document.createElement('main');
    main.className = 'main-content';
    main.innerHTML = `
        <div style="padding: calc(var(--spacing-unit) * 4);">
            <h1>Portfolio</h1>
            <p>Minimal design inspired by Teenage Engineering.</p>
        </div>
    `;
    app.appendChild(main);
}
