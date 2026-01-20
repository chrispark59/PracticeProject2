// About section component

export function renderAbout(container: HTMLElement): HTMLElement {
    const section = document.createElement('section');
    section.className = 'about-section';
    section.id = 'about';

    const content = document.createElement('div');
    content.className = 'about-content';

    const heading = document.createElement('h2');
    heading.className = 'about-heading';
    heading.textContent = 'about';

    const bio = document.createElement('div');
    bio.className = 'about-bio';

    const paragraph1 = document.createElement('p');
    paragraph1.textContent = 'Designer and developer focused on creating minimal, functional digital experiences. Inspired by the intersection of technology and design.';

    const paragraph2 = document.createElement('p');
    paragraph2.textContent = 'Currently exploring new ways to blend form and function in interactive media.';

    bio.appendChild(paragraph1);
    bio.appendChild(paragraph2);

    content.appendChild(heading);
    content.appendChild(bio);
    section.appendChild(content);
    container.appendChild(section);

    return section;
}
