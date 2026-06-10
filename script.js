let currentFilter = 'all';

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderFileCards();
    setupEventListeners();
});

// Render all file cards
function renderFileCards() {
    const fileList = document.getElementById('fileList');
    fileList.innerHTML = '';

    const filteredTeachers = currentFilter === 'all' 
        ? teachers 
        : teachers.filter(t => t.threatLevel === currentFilter);

    filteredTeachers.forEach(teacher => {
        const card = createFileCard(teacher);
        fileList.appendChild(card);
    });
}

// Create individual file card
function createFileCard(teacher) {
    const card = document.createElement('div');
    card.className = 'file-card';
    
    const threatEmoji = {
        critical: '🔴',
        high: '🟠',
        medium: '🟡',
        low: '🟢'
    };

    card.innerHTML = `
        <span class="threat-level ${teacher.threatLevel}">
            ${threatEmoji[teacher.threatLevel]} ${teacher.threatLevel.toUpperCase()}
        </span>
        <h3>${teacher.name}</h3>
        <p><strong>Position:</strong> ${teacher.position}</p>
        <p><strong>File ID:</strong> SCH-${String(teacher.id).padStart(4, '0')}-${Math.random().toString(36).substr(2, 5).toUpperCase()}</p>
        <p>${teacher.behaviourPatterns[0]}</p>
        <button class="read-more" data-id="${teacher.id}">VIEW CLASSIFIED FILE</button>
    `;

    card.addEventListener('click', (e) => {
        if (e.target.classList.contains('read-more')) {
            openModal(teacher.id);
        }
    });

    return card;
}

// Open modal with full details
function openModal(teacherId) {
    const teacher = teachers.find(t => t.id === teacherId);
    const modal = document.getElementById('fileModal');
    const modalBody = document.getElementById('modalBody');

    const threatEmoji = {
        critical: '🔴',
        high: '🟠',
        medium: '🟡',
        low: '🟢'
    };

    const timestamp = new Date().toISOString().split('T')[0];

    modalBody.innerHTML = `
        <div class="file-detail">
            <div class="detail-header">
                <div>
                    <h2>${teacher.name}</h2>
                    <span class="threat-level ${teacher.threatLevel}">
                        ${threatEmoji[teacher.threatLevel]} ${teacher.threatLevel.toUpperCase()}
                    </span>
                </div>
                <div style="text-align: right; font-size: 0.8em; color: #666;">
                    <div>FILE ID: SCH-${String(teacher.id).padStart(4, '0')}</div>
                    <div>ACCESSED: ${timestamp}</div>
                    <div style="color: #ff0000;">CLASSIFIED</div>
                </div>
            </div>

            <div class="detail-section">
                <h3>📋 BASIC INFORMATION</h3>
                <ul>
                    <li><strong>Position:</strong> ${teacher.position}</li>
                    <li><strong>Status:</strong> ACTIVE</li>
                    <li><strong>Clearance Required:</strong> OMEGA-7</li>
                </ul>
            </div>

            <div class="detail-section">
                <h3>🎭 BEHAVIOUR PATTERNS</h3>
                <ul>
                    ${teacher.behaviourPatterns.map(pattern => `<li>${pattern}</li>`).join('')}
                </ul>
            </div>

            <div class="detail-section">
                <h3>⚠️ KNOWN WEAKNESSES</h3>
                <ul>
                    ${teacher.knownWeaknesses.map(weakness => `<li>${weakness}</li>`).join('')}
                </ul>
            </div>

            <div class="detail-section">
                <h3>📍 SIGHTINGS</h3>
                <ul>
                    ${teacher.sightings.map(sighting => `<li>${sighting}</li>`).join('')}
                </ul>
            </div>

            <div class="detail-section">
                <h3>⚡ SPECIAL ABILITIES</h3>
                <ul>
                    ${teacher.specialAbilities.map(ability => `<li>${ability}</li>`).join('')}
                </ul>
            </div>

            <div class="notes">
                <strong>CLASSIFIED NOTES:</strong>
                <p style="margin-top: 10px;">${teacher.classifiedNotes}</p>
            </div>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ff0000; font-size: 0.8em; color: #666; text-align: center;">
                <p>This document is for educational and entertainment purposes only.</p>
                <p>Unauthorized distribution prohibited. 🔒</p>
            </div>
        </div>
    `;

    modal.classList.add('show');
}

// Close modal
function closeModal() {
    const modal = document.getElementById('fileModal');
    modal.classList.remove('show');
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.getAttribute('data-filter');
            renderFileCards();
        });
    });

    // Close modal
    document.querySelector('.close-btn').addEventListener('click', closeModal);

    document.getElementById('fileModal').addEventListener('click', (e) => {
        if (e.target.id === 'fileModal') {
            closeModal();
        }
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Easter egg: Konami code
let konamiIndex = 0;
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiIndex = (e.key === konamiCode[konamiIndex]) ? konamiIndex + 1 : 0;
    if (konamiIndex === konamiCode.length) {
        triggerEasterEgg();
        konamiIndex = 0;
    }
});

function triggerEasterEgg() {
    const body = document.body;
    body.style.filter = 'hue-rotate(360deg)';
    
    setTimeout(() => {
        body.style.transition = 'filter 2s ease';
        body.style.filter = 'hue-rotate(0deg)';
    }, 100);

    alert('🎮 YOU FOUND THE EASTER EGG! Access level upgraded to ULTRA SECRET!');
}