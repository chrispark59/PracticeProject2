// TE Portfolio - Main entry point

const app = document.getElementById('app');

if (app) {
    app.innerHTML = `
        <div style="padding: calc(var(--spacing-unit) * 4);">
            <h1>Portfolio</h1>
            <p>Minimal design inspired by Teenage Engineering.</p>
        </div>
    `;
}
