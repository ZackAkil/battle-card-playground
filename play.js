function playGame() {
    return {
        availableCards: [],
        challenges: [],
        selectedChallenge: null,
        showNewChallenge: false,
        newChallengeName: '',
        newChallengeDescription: '',
        draggedCard: null,
        handCollapsed: false,
        editingChallengeId: null,
        editChallengeName: '',
        editChallengeDescription: '',
        editSolutionJustification: '',
        editingJustification: false,

        init() {
            this.availableCards = loadCards();
            this.challenges = loadChallenges();

            // Set up drag and drop for the play area
            const playArea = document.querySelector('.played-cards-area');
            if (playArea) {
                playArea.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'copy';
                });

                playArea.addEventListener('drop', (e) => {
                    e.preventDefault();
                    if (this.draggedCard && this.selectedChallenge) {
                        this.playCard(this.draggedCard);
                    }
                });
            }
        },

        renderCard(card, size = 'normal') {
            if (!card) return '';
            return getCardTemplate(card, size);
        },

        getCardById(cardId) {
            return this.availableCards.find(c => c.id === cardId);
        },

        addChallenge() {
            if (!this.newChallengeName.trim()) {
                alert('Please enter a challenge name');
                return;
            }

            const newChallenge = {
                id: Date.now().toString(),
                name: this.newChallengeName,
                description: this.newChallengeDescription,
                playedCards: [],
                solutionJustification: '',
                createdAt: new Date().toISOString()
            };

            this.challenges.push(newChallenge);
            saveChallenges(this.challenges);

            // Reset form and select the new challenge
            this.newChallengeName = '';
            this.newChallengeDescription = '';
            this.showNewChallenge = false;
            this.selectChallenge(newChallenge);
        },

        selectChallenge(challenge) {
            this.selectedChallenge = challenge;
        },

        deleteChallenge(index) {
            if (confirm('Are you sure you want to delete this challenge?')) {
                const challengeToDelete = this.challenges[index];
                this.challenges.splice(index, 1);
                saveChallenges(this.challenges);

                // Clear selection if deleted challenge was selected
                if (this.selectedChallenge && this.selectedChallenge.id === challengeToDelete.id) {
                    this.selectedChallenge = null;
                }
            }
        },

        playCard(card) {
            if (!this.selectedChallenge) {
                alert('Please select a challenge first');
                return;
            }

            // Initialize playedCards array if it doesn't exist
            if (!this.selectedChallenge.playedCards) {
                this.selectedChallenge.playedCards = [];
            }

            // Check if card is already played in this challenge
            if (this.selectedChallenge.playedCards.includes(card.id)) {
                return;
            }

            // Add card to challenge
            this.selectedChallenge.playedCards.push(card.id);

            // Update challenges in storage
            const challengeIndex = this.challenges.findIndex(c => c.id === this.selectedChallenge.id);
            if (challengeIndex !== -1) {
                this.challenges[challengeIndex] = this.selectedChallenge;
                saveChallenges(this.challenges);
            }
        },

        removeCardFromChallenge(cardId) {
            if (!this.selectedChallenge || !this.selectedChallenge.playedCards) return;

            const index = this.selectedChallenge.playedCards.indexOf(cardId);
            if (index > -1) {
                this.selectedChallenge.playedCards.splice(index, 1);

                // Update challenges in storage
                const challengeIndex = this.challenges.findIndex(c => c.id === this.selectedChallenge.id);
                if (challengeIndex !== -1) {
                    this.challenges[challengeIndex] = this.selectedChallenge;
                    saveChallenges(this.challenges);
                }
            }
        },

        isCardInPlay(cardId) {
            if (!this.selectedChallenge || !this.selectedChallenge.playedCards) return false;
            return this.selectedChallenge.playedCards.includes(cardId);
        },

        dragCard(card) {
            this.draggedCard = card;
        },

        startEditChallenge(challenge) {
            this.editingChallengeId = challenge.id;
            this.editChallengeName = challenge.name;
            this.editChallengeDescription = challenge.description || '';
        },

        saveEditChallenge() {
            if (!this.editChallengeName.trim()) {
                alert('Challenge name cannot be empty');
                return;
            }

            const challengeIndex = this.challenges.findIndex(c => c.id === this.editingChallengeId);
            if (challengeIndex !== -1) {
                this.challenges[challengeIndex].name = this.editChallengeName;
                this.challenges[challengeIndex].description = this.editChallengeDescription;

                // Update selected challenge if it's the one being edited
                if (this.selectedChallenge && this.selectedChallenge.id === this.editingChallengeId) {
                    this.selectedChallenge.name = this.editChallengeName;
                    this.selectedChallenge.description = this.editChallengeDescription;
                }

                saveChallenges(this.challenges);
            }

            this.cancelEditChallenge();
        },

        cancelEditChallenge() {
            this.editingChallengeId = null;
            this.editChallengeName = '';
            this.editChallengeDescription = '';
        },

        startEditJustification() {
            if (!this.selectedChallenge) return;
            this.editingJustification = true;
            this.editSolutionJustification = this.selectedChallenge.solutionJustification || '';
        },

        saveJustification() {
            if (!this.selectedChallenge) return;

            this.selectedChallenge.solutionJustification = this.editSolutionJustification;

            const challengeIndex = this.challenges.findIndex(c => c.id === this.selectedChallenge.id);
            if (challengeIndex !== -1) {
                this.challenges[challengeIndex].solutionJustification = this.editSolutionJustification;
                saveChallenges(this.challenges);
            }

            this.editingJustification = false;
            this.editSolutionJustification = '';
        },

        cancelEditJustification() {
            this.editingJustification = false;
            this.editSolutionJustification = '';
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