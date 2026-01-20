// Contact section component

export function renderContact(container: HTMLElement): HTMLElement {
    const section = document.createElement('section');
    section.className = 'contact-section';
    section.id = 'contact';

    const content = document.createElement('div');
    content.className = 'contact-content';

    const heading = document.createElement('h2');
    heading.className = 'contact-heading';
    heading.textContent = 'contact';

    const links = document.createElement('div');
    links.className = 'contact-links';

    // Email
    const emailLink = document.createElement('a');
    emailLink.href = 'mailto:hello@example.com';
    emailLink.className = 'contact-link';
    emailLink.textContent = 'hello@example.com';
    links.appendChild(emailLink);

    // GitHub
    const githubLink = document.createElement('a');
    githubLink.href = 'https://github.com';
    githubLink.target = '_blank';
    githubLink.rel = 'noopener noreferrer';
    githubLink.className = 'contact-link';
    githubLink.textContent = 'github';
    links.appendChild(githubLink);

    // Twitter/X
    const twitterLink = document.createElement('a');
    twitterLink.href = 'https://x.com';
    twitterLink.target = '_blank';
    twitterLink.rel = 'noopener noreferrer';
    twitterLink.className = 'contact-link';
    twitterLink.textContent = 'x / twitter';
    links.appendChild(twitterLink);

    // LinkedIn
    const linkedinLink = document.createElement('a');
    linkedinLink.href = 'https://linkedin.com';
    linkedinLink.target = '_blank';
    linkedinLink.rel = 'noopener noreferrer';
    linkedinLink.className = 'contact-link';
    linkedinLink.textContent = 'linkedin';
    links.appendChild(linkedinLink);

    content.appendChild(heading);
    content.appendChild(links);
    section.appendChild(content);
    container.appendChild(section);

    return section;
}
