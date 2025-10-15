// Shared card component HTML template
function getCardTemplate(card, size = 'normal') {
    const sizeClass = size === 'small' ? 'small-card' : '';
    return `
        <div class="card-preview ${sizeClass}" style="background: ${card.color || '#888'}">
            <div class="card-header">
                <div class="card-header-left">
                    <span class="card-name">${card.name || 'Card Name'}</span>
                    ${card.webLink ? `
                        <div class="card-link">
                            <a href="${card.webLink}" target="_blank" onclick="event.stopPropagation()">${card.webLink}</a>
                        </div>
                    ` : ''}
                </div>
                ${card.effort ? `
                    <div class="card-effort">
                        <span class="effort-label">Effort:</span>
                        <span class="effort-value">${card.effort}</span>
                    </div>
                ` : ''}
            </div>
            ${card.image ? `
                <div class="card-image-box">
                    <img src="${card.image}" alt="Card art">
                </div>
            ` : ''}
            ${card.type ? `
                <div class="card-type-bar">
                    <span>${card.type}</span>
                </div>
            ` : ''}
            ${card.text ? `
                <div class="card-text-box">${card.text}</div>
            ` : ''}
            ${(card.pros || card.cons) ? `
                <div class="pros-cons-container">
                    ${card.pros ? `
                        <div class="pros-section">
                            <div class="pros-header">✓ Pros</div>
                            <div class="pros-list">${card.pros}</div>
                        </div>
                    ` : ''}
                    ${card.cons ? `
                        <div class="cons-section">
                            <div class="cons-header">✗ Cons</div>
                            <div class="cons-list">${card.cons}</div>
                        </div>
                    ` : ''}
                </div>
            ` : ''}
            ${card.stats ? `
                <div class="card-footer">
                    <span></span>
                    <span class="card-stats">${card.stats}</span>
                </div>
            ` : ''}
        </div>
    `;
}

// Load cards from localStorage
function loadCards() {
    const stored = localStorage.getItem('cards');
    if (stored) {
        let cards = JSON.parse(stored);
        // Migrate old 'cost' field to 'effort' if needed
        cards = cards.map(card => {
            if (card.cost && !card.effort) {
                card.effort = card.cost;
                delete card.cost;
            }
            return card;
        });
        return cards;
    }
    return [];
}

// Load challenges from localStorage
function loadChallenges() {
    const stored = localStorage.getItem('challenges');
    if (stored) {
        return JSON.parse(stored);
    }
    return [];
}

// Save challenges to localStorage
function saveChallenges(challenges) {
    localStorage.setItem('challenges', JSON.stringify(challenges));
}

// Export all data as JSON
function exportAllData() {
    const data = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        cards: loadCards(),
        challenges: loadChallenges()
    };

    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `card-game-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Import data from JSON
function importData(jsonStr) {
    try {
        const data = JSON.parse(jsonStr);

        // Validate data structure
        if (!data.cards || !Array.isArray(data.cards)) {
            throw new Error('Invalid data: missing or invalid cards array');
        }
        if (!data.challenges || !Array.isArray(data.challenges)) {
            throw new Error('Invalid data: missing or invalid challenges array');
        }

        // Confirm before overwriting
        const cardCount = data.cards.length;
        const challengeCount = data.challenges.length;

        if (!confirm(`This will import ${cardCount} cards and ${challengeCount} challenges. This will REPLACE all existing data. Continue?`)) {
            return false;
        }

        // Import data
        localStorage.setItem('cards', JSON.stringify(data.cards));
        localStorage.setItem('challenges', JSON.stringify(data.challenges));

        return true;
    } catch (error) {
        alert('Error importing data: ' + error.message);
        return false;
    }
}