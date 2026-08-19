# SnippetVault

SnippetVault is a lightweight, local code snippet manager that allows developers to store, categorize (with tags), and easily search for pieces of code they frequently use. It features a beautiful dark-mode interface and a fast, responsive single-page architecture.

## Features
- **Create Snippets:** Add snippets with a title, language, code block, and multiple tags.
- **View Snippets:** A responsive masonry-style grid to view saved code.
- **Search:** Real-time search filtering by title and tags.
- **Responsive UI:** Dark theme, styled inputs, modal interactions, and SVG icons.
- **Zero Configuration DB:** Uses a local JSON file to store data, so it runs out-of-the-box on any machine with Node.js without needing a database server or compiling C++ bindings.

## Tech Stack
* **Backend:** Node.js, Express.js
* **Database:** JSON file store 
* **Frontend:** HTML5, Vanilla CSS, Vanilla JavaScript (Fetch API)
* **Testing:** Jest, Supertest

## How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/bigsmoke1404/SnippetVault.git
   ```
2. Navigate to the project folder:
   ```bash
   cd SnippetVault
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open your web browser and navigate to **http://localhost:3000**

## Running Tests
To run the automated API tests:
```bash
npm test
```
