const articles = [
    {
        id: 1,
        title: "The Growing Challenge of Plastic Pollution",
        category: "environment",
        image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Sekolah_Santo_Kristoforus_1_Grogol_%282025%29.jpg",
        date: "December 2026",
        readTime: "4 min read",
        description:
            "Understanding the impact of plastic waste on ecosystems and the environment.",
        problem:
            "Plastic pollution continues to affect ecosystems across the world. Improper waste management allows plastic materials to enter rivers, oceans, and natural habitats.",
        research:
            "Researchers are examining how plastic waste travels through the environment and how different waste management strategies can reduce its impact.",
        findings: [
            "Plastic waste can persist in the environment for a long time.",
            "Improved waste management can help reduce pollution.",
            "Public awareness plays an important role in prevention."
        ],
        importance:
            "Reducing plastic pollution is essential for protecting ecosystems and maintaining environmental quality.",
        next:
            "Better recycling systems, responsible consumption, and innovative materials can contribute to long-term solutions.",
        sourceName: "Add your verified research source",
        sourceUrl: ""
    },
    {
        id: 2,
        title: "The Future of Renewable Energy",
        category: "energy",
        image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Sekolah_Santo_Kristoforus_1_Grogol_%282025%29.jpg",
        date: "December 2026",
        readTime: "5 min read",
        description:
            "How renewable energy technologies are shaping a more sustainable future.",
        problem:
            "Dependence on fossil fuels contributes to greenhouse gas emissions and creates challenges for long-term energy sustainability.",
        research:
            "Research continues to explore renewable energy technologies, including solar, wind, and energy storage systems.",
        findings: [
            "Renewable energy sources can reduce dependence on fossil fuels.",
            "Energy storage helps manage fluctuations in renewable electricity.",
            "Technological development can improve energy efficiency."
        ],
        importance:
            "Renewable energy is an important part of the transition toward a more sustainable energy system.",
        next:
            "Further innovation in energy storage and electricity infrastructure can support wider renewable energy adoption.",
        sourceName: "Add your verified research source",
        sourceUrl: ""
    },
    {
        id: 3,
        title: "Artificial Intelligence in Modern Healthcare",
        category: "technology",
        image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Sekolah_Santo_Kristoforus_1_Grogol_%282025%29.jpg",
        date: "December 2026",
        readTime: "4 min read",
        description:
            "Exploring how artificial intelligence can support healthcare research and services.",
        problem:
            "Healthcare systems face challenges involving large amounts of information, efficiency, and access to medical services.",
        research:
            "Researchers are studying how artificial intelligence can assist with medical data analysis and support healthcare professionals.",
        findings: [
            "AI can help analyze large datasets.",
            "AI tools may support certain medical decision-making processes.",
            "Human oversight remains important in healthcare."
        ],
        importance:
            "Responsible use of AI could support healthcare professionals and improve certain medical services.",
        next:
            "Further research is needed to improve reliability, privacy, and responsible implementation.",
        sourceName: "Add your verified research source",
        sourceUrl: ""
    }
];

const articleGrid = document.getElementById("article-grid");
const articleModal = document.getElementById("article-modal");
const modalContent = document.getElementById("modal-content");
const closeModal = document.getElementById("close-modal");

// ========== DISPLAY ARTICLES ========== //
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function displayArticles() {
    if (!articleGrid) return;
    articleGrid.innerHTML = articles.map(article => `
        <article class="article-card">
            <a href="#article-modal"
               class="article-card__link"
               data-article-id="${article.id}">
                <div class="article-image">
                    <img
                        src="${escapeHTML(article.image)}"
                        alt="${escapeHTML(article.title)}"
                        loading="lazy"
                    >
                </div>

                <div class="article-content">
                    <span class="article-category ${article.category.toLowerCase()}">
                        ${escapeHTML(article.category)}
                    </span>
                    <h3>${escapeHTML(article.title)}</h3>
                    <p>${escapeHTML(article.description)}</p>
                    <div class="article-meta">
                        <span>${escapeHTML(article.date)}</span>
                        <span>${escapeHTML(article.readTime)}</span>
                    </div>
                </div>
            </a>
        </article>
    `).join("");
}


// ========== OPEN ARTICLE ========== //
function openArticle(id) {
    const article = articles.find(item => item.id === Number(id));
    if (!article || !modalContent || !articleModal) return;
    const findingsHTML = article.findings.map(item => `
        <li>${escapeHTML(item)}</li>
    `).join("");

    const sourceHTML = article.sourceUrl
        ? `<a href="${escapeHTML(article.sourceUrl)}"
              target="_blank"
              rel="noopener noreferrer">
              ${escapeHTML(article.sourceName)}
           </a>`
        : escapeHTML(article.sourceName);

    modalContent.innerHTML = `
        <span class="article-category modal-category ${article.category.toLowerCase()}">
            ${escapeHTML(article.category)}
        </span>

        <h2 class="modal-title" id="modal-title">
            ${escapeHTML(article.title)}
        </h2>

        <p class="modal-meta">
            ${escapeHTML(article.date)} &nbsp; | &nbsp;
            ${escapeHTML(article.readTime)}
        </p>

        <img
            class="modal-image"
            src="${escapeHTML(article.image)}"
            alt="${escapeHTML(article.title)}"
        >

        <div class="modal-body">

            <p>${escapeHTML(article.description)}</p>

            <h3>The Problem</h3>
            <p>${escapeHTML(article.problem)}</p>

            <h3>The Research</h3>
            <p>${escapeHTML(article.research)}</p>

            <h3>Key Findings</h3>
            <ul>${findingsHTML}</ul>

            <h3>Why It Matters</h3>
            <p>${escapeHTML(article.importance)}</p>

            <h3>What's Next?</h3>
            <p>${escapeHTML(article.next)}</p>
        </div>
        <div class="modal-source">
            <strong>Source:</strong> ${sourceHTML}
        </div>
    `;
    articleModal.classList.add("active");
    articleModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModal?.focus();
    if (typeof renderIgCommentsSection === "function") {
        renderIgCommentsSection("explore-comments-box", article.dbId || article.id);
    }
}

// ========== CLOSE MODAL ========== //
function closeArticle() {
    if (!articleModal) return;
    articleModal.classList.remove("active");
    articleModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

// ARTICLE CARD
articleGrid?.addEventListener("click", function(event) {
    const articleLink = event.target.closest("[data-article-id]");
    if (!articleLink) return;
    event.preventDefault();
    openArticle(articleLink.dataset.articleId);
});

// CLOSE BUTTON
closeModal?.addEventListener("click", closeArticle);

articleModal?.addEventListener("click", function(event) {
    if (event.target === articleModal) {
        closeArticle();
    }

});

// PRESS ESCAPE
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeArticle();
    }
});
displayArticles();