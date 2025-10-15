function cardBuilder() {
    return {
        cards: [],
        editingId: null,
        draggedCard: null,
        draggedOverCard: null,
        currentCard: {
            name: '',
            effort: '',
            type: '',
            text: '',
            stats: '',
            image: '',
            color: '#4A90E2',
            pros: '',
            cons: '',
            webLink: ''
        },
        colors: [
            { name: 'White', value: '#FFFBD5' },
            { name: 'Blue', value: '#4A90E2' },
            { name: 'Black', value: '#3D3D3D' },
            { name: 'Red', value: '#E74C3C' },
            { name: 'Green', value: '#27AE60' },
            { name: 'Gold', value: '#F4D03F' },
            { name: 'Colorless', value: '#95A5A6' },
            { name: 'Purple', value: '#9B59B6' }
        ],

        init() {
            this.loadCards();
        },

        loadCards() {
            const stored = localStorage.getItem('cards');
            if (stored) {
                this.cards = JSON.parse(stored);
                // Migrate old 'cost' field to 'effort' if needed
                this.cards = this.cards.map(card => {
                    if (card.cost && !card.effort) {
                        card.effort = card.cost;
                        delete card.cost;
                    }
                    return card;
                });
                // Save migrated data
                localStorage.setItem('cards', JSON.stringify(this.cards));
            }
        },

        saveCard() {
            if (!this.currentCard.name) {
                alert('Please enter a card name');
                return;
            }

            if (this.editingId) {
                // Update existing card
                const index = this.cards.findIndex(c => c.id === this.editingId);
                if (index !== -1) {
                    this.cards[index] = { ...this.currentCard, id: this.editingId };
                }
                localStorage.setItem('cards', JSON.stringify(this.cards));
                // Keep the card selected after update - don't reset form
            } else {
                // Add new card
                const newCard = {
                    ...this.currentCard,
                    id: Date.now().toString()
                };
                this.cards.push(newCard);
                localStorage.setItem('cards', JSON.stringify(this.cards));
                this.resetForm();
            }
        },

        editCard(card) {
            this.currentCard = { ...card };
            this.editingId = card.id;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },

        deleteCard(id) {
            if (confirm('Are you sure you want to delete this card?')) {
                this.cards = this.cards.filter(c => c.id !== id);
                localStorage.setItem('cards', JSON.stringify(this.cards));

                if (this.editingId === id) {
                    this.resetForm();
                }
            }
        },

        resetForm() {
            this.editingId = null;
            this.currentCard = {
                name: '',
                effort: '',
                type: '',
                text: '',
                stats: '',
                image: '',
                color: '#4A90E2',
                pros: '',
                cons: '',
                webLink: ''
            };
        },

        startDrag(card) {
            this.draggedCard = card;
        },

        dragOver(card) {
            if (this.draggedCard && this.draggedCard.id !== card.id) {
                this.draggedOverCard = card;
            }
        },

        dragLeave() {
            this.draggedOverCard = null;
        },

        drop(card) {
            if (this.draggedCard && this.draggedCard.id !== card.id) {
                const draggedIndex = this.cards.findIndex(c => c.id === this.draggedCard.id);
                const dropIndex = this.cards.findIndex(c => c.id === card.id);

                if (draggedIndex !== -1 && dropIndex !== -1) {
                    // Remove dragged card from original position
                    const [draggedItem] = this.cards.splice(draggedIndex, 1);
                    // Insert at new position
                    this.cards.splice(dropIndex, 0, draggedItem);
                    // Save to localStorage
                    localStorage.setItem('cards', JSON.stringify(this.cards));
                }
            }
            this.draggedCard = null;
            this.draggedOverCard = null;
        },

        dragEnd() {
            this.draggedCard = null;
            this.draggedOverCard = null;
        },

        exportData() {
            exportAllData();
        },

        importData(event) {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (e) => {
                if (importData(e.target.result)) {
                    // Reload the page to show imported data
                    window.location.reload();
                }
            };
            reader.readAsText(file);

            // Clear the file input
            event.target.value = '';
        }
    };
}