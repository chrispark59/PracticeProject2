// Navigation component - minimal TE-style header

export interface NavLink {
    label: string;
    href: string;
}

const navLinks: NavLink[] = [
    { label: 'projects', href: '#projects' },
    { label: 'about', href: '#about' },
    { label: 'contact', href: '#contact' },
];

export function renderNav(container: HTMLElement): void {
    const nav = document.createElement('nav');
    nav.className = 'nav';

    const siteName = document.createElement('a');
    siteName.className = 'nav-logo';
    siteName.href = '#projects';
    siteName.textContent = 'portfolio';

    const linksList = document.createElement('ul');
    linksList.className = 'nav-links';

    navLinks.forEach((link) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.className = 'nav-link';
        a.href = link.href;
        a.textContent = link.label;
        li.appendChild(a);
        linksList.appendChild(li);
    });

    nav.appendChild(siteName);
    nav.appendChild(linksList);
    container.appendChild(nav);
}
