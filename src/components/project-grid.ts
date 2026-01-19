// Project Grid Component
import { projects, Project } from '../data/projects';

export function renderProjectGrid(container: HTMLElement): HTMLElement {
    const section = document.createElement('section');
    section.className = 'project-grid-section';
    section.id = 'projects';

    const grid = document.createElement('div');
    grid.className = 'project-grid';

    projects.forEach((project: Project) => {
        const card = createProjectCard(project);
        grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);

    return section;
}

function createProjectCard(project: Project): HTMLElement {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.projectId = project.id;

    card.innerHTML = `
        <div class="project-card-image">
            <img src="${project.thumbnail}" alt="${project.title}" loading="lazy">
        </div>
        <div class="project-card-info">
            <h3 class="project-card-title">${project.title}</h3>
            <p class="project-card-meta">${project.category} · ${project.year}</p>
        </div>
    `;

    return card;
}
