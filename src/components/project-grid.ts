// Project Grid Component
import { projects, Project } from '../data/projects';
import { renderProjectCard } from './project-card';
import { showModal } from './modal';

export function renderProjectGrid(container: HTMLElement): HTMLElement {
    const section = document.createElement('section');
    section.className = 'project-grid-section';
    section.id = 'projects';

    const grid = document.createElement('div');
    grid.className = 'project-grid';

    projects.forEach((project: Project) => {
        const card = renderProjectCard(project);
        card.addEventListener('click', () => {
            showModal(project);
        });
        grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);

    return section;
}
