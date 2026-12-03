# Portfolio Website

This repository contains the codebase for my personal portfolio website. The website showcases my skills, projects, experience, and achievements in a clean and modern design.

---

## Technologies Used

### Frontend

- **React.js**: For building the user interface.
- **CSS Modules**: For styling components.
- **HTML5**: Semantic markup for the structure.
- **JavaScript (ES6+)**: For dynamic functionalities.

### Additional Tools

- **JSON**: To structure and manage data like skills and experience.
- **Git**: Version control.
- **Netlify/Vercel**: Hosting the portfolio (optional).

---
## 🌐 Lien du Projet
[Portfolio Link ](https://mariemcharefprofolio.netlify.app/)

## Installation and Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/mariemcharef/portfolio_website.git
   ```

## Updating project cards

Edit the `extra.items` array in `src/content.js`. Each entry supports:

- `media`: image path for the project card.
- `title`: project name.
- `text`: short description.
- `href` (optional): destination for a linked card, which opens in a new tab. Entries without an `href` are non-interactive.

The Projects section is omitted when `extra.items` is empty.
