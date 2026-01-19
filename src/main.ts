// TE Portfolio - Main entry point

import { renderNav } from './components/nav';
import { renderProjectGrid } from './components/project-grid';

const app = document.getElementById('app');

if (app) {
    // Render navigation
    renderNav(app);

    // Create main content area
    const main = document.createElement('main');
    main.className = 'main-content';
    app.appendChild(main);

    // Render project grid
    renderProjectGrid(main);
}
