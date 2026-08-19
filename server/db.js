const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'snippets.json');

// Initialize db file if it doesn't exist
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify([]));
}

const getSnippets = () => {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
};

const saveSnippets = (snippets) => {
  fs.writeFileSync(dbPath, JSON.stringify(snippets, null, 2));
};

module.exports = {
  getSnippets,
  saveSnippets
};
