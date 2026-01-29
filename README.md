# Risk & Cybersecurity Blog - Static HTML Version

A clean, professional static blog for cybersecurity, risk, and governance articles.

## Project Structure

```
static_blog/
├── index.html          # Homepage with article list
├── about.html          # About page
├── events.html         # Events & Publications page
├── css/
│   └── style.css       # All styles
├── js/
│   ├── articles.js     # ⭐ EDIT THIS TO ADD ARTICLES
│   └── main.js         # Rendering logic
└── articles/
    ├── _TEMPLATE.html  # Copy this for new articles
    └── *.html          # Individual article pages
```

---

## How to Publish a New Article

### Step 1: Add to articles.js

Open `js/articles.js` and add your article to the top of the `ARTICLES` array:

```javascript
const ARTICLES = [
    {
        id: 7,  // Increment from last ID
        title: "Your New Article Title",
        excerpt: "A 1-2 sentence summary that appears on the homepage...",
        category: "Cybersecurity",  // Choose: Leadership, Risk, Cybersecurity, Governance, Technology
        date: "Feb 1, 2026",
        readTime: "5 min read",
        views: 0,
        likes: 0,
        slug: "your-article-slug"  // URL-friendly name (lowercase, hyphens)
    },
    // ... existing articles
];
```

### Step 2: Create the Article Page

1. Copy `articles/_TEMPLATE.html`
2. Rename it to match your slug: `articles/your-article-slug.html`
3. Edit the file and update:
   - `<title>` tag
   - Category badge
   - Date and read time
   - `<h1>` title
   - Article body content
   - `currentSlug` variable at the bottom

### Step 3: Upload to Hosting

Upload all changed files to your web hosting.

---

## Hosting Options

### GitHub Pages (Free)
1. Create a GitHub repository
2. Push your files
3. Go to Settings → Pages → Enable
4. Your site will be at `username.github.io/repo-name`

### Netlify (Free)
1. Create account at netlify.com
2. Drag & drop your folder
3. Get instant URL (can add custom domain)

### Google Sites (Limited)
Google Sites doesn't support custom HTML/CSS/JS directly. You would need to:
- Host files elsewhere (GitHub, Netlify)
- Embed via iframe (not recommended)

### Traditional Web Hosting
Upload via FTP to any web host (GoDaddy, Hostinger, etc.)

---

## Customization

### Change Site Title/Tagline
Edit in `index.html`:
```html
<h1 class="page-title">RISK & CYBERSECURITY</h1>
<p class="page-subtitle">Thoughts from the Field</p>
```

### Change Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-blue: #4a7298;
    --nav-bg: #5d8ab4;
    --text-dark: #2d3748;
    --accent-red: #e53e3e;
}
```

### Add Social Links
Update href attributes in the navigation:
```html
<a href="https://twitter.com/yourhandle" class="social-icon">...</a>
```

### Add New Categories
1. Add category name to articles
2. Update category badge colors in CSS if desired

---

## Article Writing Tips

### Formatting Available
- `<h2>` - Section headings
- `<h3>` - Subsection headings
- `<p>` - Paragraphs
- `<ul>/<li>` - Bullet lists
- `<ol>/<li>` - Numbered lists
- `<blockquote>` - Quotes/callouts
- `<code>` - Inline code
- `<pre><code>` - Code blocks
- `<strong>` - Bold text
- `<em>` - Italic text

### Example Article Structure
```html
<div class="article-body">
    <p>Introduction paragraph...</p>
    
    <h2>First Major Point</h2>
    <p>Content...</p>
    
    <h2>Second Major Point</h2>
    <p>Content...</p>
    <ul>
        <li>Supporting point</li>
        <li>Another point</li>
    </ul>
    
    <h2>Conclusion</h2>
    <p>Wrap up...</p>
</div>
```

---

## Quick Reference

| Task | File to Edit |
|------|--------------|
| Add new article | `js/articles.js` + create `articles/slug.html` |
| Change site colors | `css/style.css` |
| Update About page | `about.html` |
| Update Events | `events.html` |
| Change navigation | All `.html` files |

---

## Need Help?

This is a simple static site - no build tools, no dependencies. Just HTML, CSS, and vanilla JavaScript. Edit files with any text editor and upload to your hosting.
