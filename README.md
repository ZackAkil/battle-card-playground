# Card Builder & Play Game

A web-based card creation and challenge-solving game where you build custom cards and use them to solve user-defined challenges. Think of it as a flexible card game system where you define both the cards and the rules.

## 🎮 Features

### Card Builder

- **Create Custom Cards** with multiple properties:
  - Name, Type, and Description
  - Effort level (e.g., Low, Medium, High, 3 days)
  - Pros and Cons lists
  - Power/Toughness stats
  - Image URLs
  - Web links for additional info
  - 8 color themes
- **Card Management**:
  - Edit existing cards (click to select)
  - Delete cards (only when selected)
  - Drag & drop to reorder your collection
  - Automatic localStorage persistence
  - Visual card preview while editing

### Play Mode

- **Challenge System**:
  - Create named challenges with descriptions
  - Play cards from your hand to solve challenges
  - Write solution justifications explaining your card choices
  - Edit challenges inline
  - Track cards played per challenge
- **Interactive Gameplay**:
  - Horizontal scrollable card hand at bottom
  - Drag & drop or click to play cards
  - Collapsible hand for more screen space
  - Visual feedback for played cards
- **No Calculations** - You decide what cards solve which challenges

### Data Management

- **Export/Import**:
  - One-click export all data as JSON
  - Import from JSON files
  - Timestamped backups
  - Share decks with others
- **Persistent Storage**:
  - All data saved in browser localStorage
  - Automatic migration of data formats

## 🚀 Getting Started

### Quick Start

1. Open `index.html` in a web browser
2. Start creating cards in the Card Builder
3. Click "Play Cards →" to switch to Play mode
4. Create challenges and play your cards

### No Installation Required

This is a standalone web application that runs entirely in your browser. No server, database, or build process needed.

## 📁 File Structure

```
ai-cards/
├── index.html          # Card Builder page
├── play.html          # Play/Challenge page
├── app.js             # Card Builder logic
├── play.js            # Play mode logic
├── shared.js          # Shared utilities and components
├── styles.css         # Main styles
├── play-styles.css    # Play page specific styles
└── README.md          # This file
```

## 🎯 How to Play

### Building Your Deck

1. **Create Cards**: Fill in card properties in the form
2. **Set Effort**: Define how much effort/resources the card requires
3. **Add Pros/Cons**: List advantages and disadvantages
4. **Save**: Click "Save Card" to add to your collection
5. **Organize**: Drag cards to reorder them

### Playing Challenges

1. **Create Challenge**: Define what problem needs solving
2. **Select Cards**: Choose cards from your hand that address the challenge
3. **Justify Solution**: Explain why your chosen cards solve the challenge
4. **Iterate**: Edit challenges and adjust your card selections as needed

## 💡 Use Cases

- **Project Planning**: Cards represent tasks, challenges are project goals
- **Learning Tool**: Cards are concepts, challenges are problems to solve
- **Decision Making**: Cards are options, challenges are scenarios
- **Game Design**: Prototype card game mechanics
- **Team Building**: Cards are team members/skills, challenges are projects

## 🎨 Card Properties Explained

- **Name**: The card's title
- **Effort**: How much work/resources needed (flexible format)
- **Type**: Category or classification
- **Card Text**: Main description or abilities
- **Pros/Cons**: Advantages and disadvantages (comma-separated)
- **Stats**: Power/Toughness or other numerical values
- **Image URL**: Visual representation (optional)
- **Web Link**: External reference (optional)
- **Color**: Visual theme (8 options)

## 💾 Data Export Format

Exported JSON structure:

```json
{
  "version": "1.0",
  "exportDate": "ISO-8601 timestamp",
  "cards": [
    {
      "id": "unique-id",
      "name": "Card Name",
      "effort": "Medium",
      "type": "Resource",
      "text": "Description",
      "pros": "Fast, Reliable",
      "cons": "Expensive",
      "stats": "3/2",
      "image": "url",
      "webLink": "url",
      "color": "#4A90E2"
    }
  ],
  "challenges": [
    {
      "id": "unique-id",
      "name": "Challenge Name",
      "description": "What needs to be solved",
      "playedCards": ["card-id-1", "card-id-2"],
      "solutionJustification": "Why these cards work",
      "createdAt": "ISO-8601 timestamp"
    }
  ]
}
```

## ⌨️ Keyboard Shortcuts

- **Enter** in name field: Add challenge (Play mode)
- **Shift+Enter** in description: Add challenge (Play mode)

## 🔧 Technical Details

- **Framework**: Alpine.js for reactivity
- **Storage**: Browser localStorage
- **Styling**: Custom CSS with flexbox/grid
- **Compatibility**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Dependencies**: Alpine.js (CDN loaded)
