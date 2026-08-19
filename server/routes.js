const express = require('express');
const router = express.Router();
const { getSnippets, saveSnippets } = require('./db');

// Get all snippets or search by query
router.get('/snippets', (req, res) => {
  const { search } = req.query;
  try {
    let snippets = getSnippets();
    
    // Sort by created_at DESC (newest first)
    snippets.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    if (search) {
      const term = search.toLowerCase();
      snippets = snippets.filter(s => 
        s.title.toLowerCase().includes(term) || 
        (s.tags && s.tags.toLowerCase().includes(term))
      );
    }
    
    res.json(snippets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new snippet
router.post('/snippets', (req, res) => {
  const { title, language, code, tags } = req.body;
  
  if (!title || !language || !code) {
    return res.status(400).json({ error: 'Title, language, and code are required' });
  }

  try {
    const snippets = getSnippets();
    
    // Generate an ID
    const newId = snippets.length > 0 ? Math.max(...snippets.map(s => s.id)) + 1 : 1;
    
    const newSnippet = {
      id: newId,
      title,
      language,
      code,
      tags: tags || '',
      created_at: new Date().toISOString()
    };
    
    snippets.push(newSnippet);
    saveSnippets(snippets);
    
    res.status(201).json(newSnippet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a snippet
router.delete('/snippets/:id', (req, res) => {
  const { id } = req.params;
  try {
    let snippets = getSnippets();
    const initialLength = snippets.length;
    
    snippets = snippets.filter(s => s.id !== parseInt(id));
    
    if (snippets.length === initialLength) {
      return res.status(404).json({ error: 'Snippet not found' });
    }
    
    saveSnippets(snippets);
    res.json({ message: 'Snippet deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
