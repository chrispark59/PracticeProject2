// Project Card Component
import { Project } from '../data/projects';

export function renderProjectCard(project: Project): HTMLElement {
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
