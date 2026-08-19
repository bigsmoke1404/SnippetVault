document.addEventListener('DOMContentLoaded', () => {
    const API_URL = '/api/snippets';
    
    // DOM Elements
    const snippetsGrid = document.getElementById('snippetsGrid');
    const searchInput = document.getElementById('searchInput');
    const addSnippetBtn = document.getElementById('addSnippetBtn');
    const snippetModal = document.getElementById('snippetModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const snippetForm = document.getElementById('snippetForm');

    // State
    let debounceTimer;

    // Fetch and render snippets
    const fetchSnippets = async (searchQuery = '') => {
        try {
            const url = searchQuery ? `${API_URL}?search=${encodeURIComponent(searchQuery)}` : API_URL;
            const res = await fetch(url);
            const snippets = await res.json();
            renderSnippets(snippets);
        } catch (err) {
            console.error('Error fetching snippets:', err);
            snippetsGrid.innerHTML = `<p style="color: var(--danger)">Error loading snippets. Ensure backend is running.</p>`;
        }
    };

    // Render snippets to the grid
    const renderSnippets = (snippets) => {
        if (snippets.length === 0) {
            snippetsGrid.innerHTML = `<p style="color: var(--text-secondary)">No snippets found.</p>`;
            return;
        }

        snippetsGrid.innerHTML = snippets.map(snippet => `
            <div class="snippet-card">
                <div class="snippet-header">
                    <div>
                        <h3 class="snippet-title">${escapeHTML(snippet.title)}</h3>
                        <p class="snippet-language">${escapeHTML(snippet.language)}</p>
                    </div>
                    <button class="delete-btn" onclick="deleteSnippet(${snippet.id})" title="Delete Snippet">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                </div>
                <pre class="snippet-code"><code>${escapeHTML(snippet.code)}</code></pre>
                <div class="snippet-tags">
                    ${snippet.tags ? snippet.tags.split(',').map(tag => `<span class="tag">${escapeHTML(tag.trim())}</span>`).join('') : ''}
                </div>
            </div>
        `).join('');
    };

    // Add new snippet
    snippetForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const newSnippet = {
            title: document.getElementById('title').value,
            language: document.getElementById('language').value,
            tags: document.getElementById('tags').value,
            code: document.getElementById('code').value
        };

        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newSnippet)
            });

            if (res.ok) {
                closeModal();
                fetchSnippets(searchInput.value);
            } else {
                const error = await res.json();
                alert(`Error: ${error.error}`);
            }
        } catch (err) {
            console.error('Error saving snippet:', err);
            alert('Failed to save snippet.');
        }
    });

    // Delete snippet (exposed globally for inline onclick)
    window.deleteSnippet = async (id) => {
        if (!confirm('Are you sure you want to delete this snippet?')) return;

        try {
            const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchSnippets(searchInput.value);
            } else {
                alert('Failed to delete snippet.');
            }
        } catch (err) {
            console.error('Error deleting snippet:', err);
        }
    };

    // Search input with debounce
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            fetchSnippets(e.target.value);
        }, 300);
    });

    // Modal controls
    const openModal = () => {
        snippetForm.reset();
        snippetModal.classList.add('active');
    };

    const closeModal = () => {
        snippetModal.classList.remove('active');
    };

    addSnippetBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    snippetModal.addEventListener('click', (e) => {
        if (e.target === snippetModal) closeModal();
    });

    // Initial fetch
    fetchSnippets();

    // Helper function to prevent XSS
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag])
        );
    }
});
