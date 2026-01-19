// Project Detail Modal Component
import { Project } from '../data/projects';

let modalContainer: HTMLElement | null = null;

function createModalElement(): HTMLElement {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" aria-label="Close modal">&times;</button>
            <div class="modal-image"></div>
            <div class="modal-info">
                <h2 class="modal-title"></h2>
                <p class="modal-meta"></p>
                <p class="modal-description"></p>
                <a class="modal-link" target="_blank" rel="noopener noreferrer"></a>
            </div>
        </div>
    `;

    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });

    // Close on X button click
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn?.addEventListener('click', () => {
        hideModal();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalContainer?.classList.contains('modal-visible')) {
            hideModal();
        }
    });

    return modal;
}

export function showModal(project: Project): void {
    // Create modal if it doesn't exist
    if (!modalContainer) {
        modalContainer = createModalElement();
        document.body.appendChild(modalContainer);
    }

    // Populate modal content
    const imageContainer = modalContainer.querySelector('.modal-image');
    const title = modalContainer.querySelector('.modal-title');
    const meta = modalContainer.querySelector('.modal-meta');
    const description = modalContainer.querySelector('.modal-description');
    const link = modalContainer.querySelector('.modal-link') as HTMLAnchorElement;

    if (imageContainer) {
        imageContainer.innerHTML = `<img src="${project.thumbnail}" alt="${project.title}">`;
    }
    if (title) {
        title.textContent = project.title;
    }
    if (meta) {
        meta.textContent = `${project.category} · ${project.year}`;
    }
    if (description) {
        description.textContent = project.description;
    }
    if (link) {
        if (project.link) {
            link.href = project.link;
            link.textContent = 'view project →';
            link.style.display = 'inline-block';
        } else {
            link.style.display = 'none';
        }
    }

    // Show modal
    modalContainer.classList.add('modal-visible');
    document.body.style.overflow = 'hidden';
}

export function hideModal(): void {
    if (modalContainer) {
        modalContainer.classList.remove('modal-visible');
        document.body.style.overflow = '';
    }
}
