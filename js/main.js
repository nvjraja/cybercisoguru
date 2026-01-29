/**
 * Main JavaScript for rendering articles
 */

document.addEventListener('DOMContentLoaded', function() {
    renderArticleList();
    renderArticleCards();
});

/**
 * Render the sidebar article list
 */
function renderArticleList() {
    const container = document.getElementById('article-list');
    if (!container) return;
    
    container.innerHTML = ARTICLES.map(article => `
        <a href="articles/${article.slug}.html" class="article-list-item">
            <div class="article-list-meta">
                <span class="category-badge">${article.category}</span>
                <span class="article-list-date">${article.date}</span>
            </div>
            <div class="article-list-title">${article.title}</div>
        </a>
    `).join('');
}

/**
 * Render the main article cards
 */
function renderArticleCards() {
    const container = document.getElementById('article-cards');
    if (!container) return;
    
    container.innerHTML = ARTICLES.map(article => `
        <article class="article-card">
            <div class="article-card-meta">
                <span class="category-badge">${article.category}</span>
                <span class="article-card-date">${article.date} • ${article.readTime}</span>
            </div>
            <a href="articles/${article.slug}.html">
                <h2 class="article-card-title">${article.title}</h2>
            </a>
            <p class="article-card-excerpt">${article.excerpt}</p>
            <div class="article-card-stats">
                <span class="stat-item">
                    <span class="material-icons">visibility</span>
                    ${article.views.toLocaleString()}
                </span>
                <span class="stat-item likes">
                    <span class="material-icons">favorite</span>
                    ${article.likes}
                </span>
            </div>
        </article>
    `).join('');
}

/**
 * Format numbers with commas
 */
function formatNumber(num) {
    return num.toLocaleString();
}
