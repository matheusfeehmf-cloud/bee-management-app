import { managementSteps } from './data/managementSteps.js';

function getDayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
}

function formatDate(date) {
    return date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
}

function initApp() {
    const now = new Date();
    const currentDay = getDayOfYear(now);
    const dateText = document.getElementById('current-date-text');
    const dayText = document.getElementById('day-of-year-text');
    const timelineProgress = document.getElementById('timeline-progress');
    const timelineIndicator = document.getElementById('timeline-indicator');
    const phasesContainer = document.getElementById('phases-container');

    // Update Banner
    dateText.textContent = formatDate(now);
    dayText.textContent = `Dia ${currentDay} de 365`;

    // Update Timeline
    const progressPercent = (currentDay / 365) * 100;
    timelineProgress.style.width = `${progressPercent}%`;
    timelineIndicator.style.left = `${progressPercent}%`;

    // Render Phases
    renderPhases(currentDay, phasesContainer);
}

function renderPhases(currentDay, container) {
    managementSteps.forEach(phase => {
        const isActive = currentDay >= phase.range[0] && currentDay <= phase.range[1];
        
        const card = document.createElement('div');
        card.className = `phase-card ${isActive ? 'active' : ''}`;
        
        card.innerHTML = `
            <span class="phase-range">Dia ${phase.range[0]} - ${phase.range[1]}</span>
            <h3>${phase.name}</h3>
            <p class="phase-description">${phase.description}</p>
            <ul class="task-list">
                ${phase.tasks.map(task => `<li class="task-item">${task}</li>`).join('')}
            </ul>
        `;

        container.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', initApp);
