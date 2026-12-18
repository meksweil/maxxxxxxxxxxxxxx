const SUPABASE_URL = 'https://mirwgpnyhillfgreqrxm.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_u8qoUUy5qJQ0UjrjNdfQHQ_wLqxFXdh';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
async function loadCommunityArticles() {
  const { data: dbArticles } = await supabaseClient
    .from('articles')
    .select('*')
    .order('created_at', { ascending: false });

  if (!dbArticles || dbArticles.length === 0) return;

  const defaultImg = 'https://wikimedia.org';

  if (typeof articles !== 'undefined' && typeof displayArticles === 'function') {
    dbArticles.forEach((item, index) => {
      const readTime = Math.max(1, Math.ceil(item.content.split(' ').length / 200)) + ' min read';
      const formattedDate = new Date(item.created_at).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      });

      articles.unshift({
        id: 1000 + index,
        title: item.title,
        category: item.category,
        image: item.image_url || defaultImg,
        date: formattedDate + ' · By ' + item.author_name,
        readTime: readTime,
        description: item.summary,
        problem: item.summary,
        research: item.content,
        findings: ['Published by ' + item.author_name + ' on INNOVATE.'],
        importance: 'Community-contributed research and insights.',
        next: 'Explore related topics across the platform.',
        sourceName: item.author_name + ' (INNOVATE Author)',
        sourceUrl: ''
      });
    });
    displayArticles();
  }

  const researchGrid = document.querySelector('.research-grid');
  if (researchGrid) {
    const cardsHtml = dbArticles.map(item => {
      const readTime = Math.max(1, Math.ceil(item.content.split(' ').length / 200)) + ' min read';
      const encoded = encodeURIComponent(JSON.stringify(item));
      return `
        <article class="article-card" style="cursor:pointer;" onclick="openHomeArticleModal('${encoded}')">
          <div class="article-image">
            <img src="${item.image_url || defaultImg}" alt="${item.title}" loading="lazy">
          </div>
          <div class="article-content">
            <span class="article-category ${item.category.toLowerCase()}">${item.category}</span>
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
            <div class="article-meta">
              <span>By ${item.author_name}</span>
              <span>${readTime}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    researchGrid.insertAdjacentHTML('afterbegin', cardsHtml);
  }
}


async function renderNavbarForUser(session) {
  const navActions = document.querySelector('.nav-actions');
  if (!navActions) return;

  if (!session || !session.user) {
    navActions.innerHTML = '<a href="login.html" class="login-btn">Login</a>';
    return;
  }

  const { data: profile } = await supabaseClient
    .from('profiles')
    .select('full_name, avatar_url')
    .eq('id', session.user.id)
    .maybeSingle();

  const displayName =
    profile?.full_name ||
    session.user.user_metadata?.full_name ||
    session.user.email.split('@')[0];

  const avatarUrl =
    profile?.avatar_url ||
    session.user.user_metadata?.avatar_url;

  const avatarHtml = avatarUrl
    ? `<img src="${avatarUrl}" alt="${displayName}" style="width:32px; height:32px; border-radius:50%; object-fit:cover; border:2px solid #29a3e5; flex-shrink:0;">`
    : `<div style="width:32px; height:32px; border-radius:50%; background:#29a3e5; color:#07111e; font-weight:800; display:flex; align-items:center; justify-content:center; font-size:0.85rem; flex-shrink:0;">${displayName.charAt(0).toUpperCase()}</div>`;

  navActions.innerHTML = `
    <a href="dashboard.html" style="display:inline-flex; align-items:center; gap:10px; text-decoration:none; color:#ffffff; font-weight:600; font-size:0.9rem; background:rgba(41,163,229,0.14); border:1px solid #29a3e5; padding:5px 16px 5px 6px; border-radius:999px;">
      ${avatarHtml}
      <span>${displayName}</span>
    </a>
  `;
}

supabaseClient.auth.getSession().then(({ data: { session } }) => {
  renderNavbarForUser(session);
});

supabaseClient.auth.onAuthStateChange((event, session) => {
  renderNavbarForUser(session);
});

function getAuthorBadgeHtml(name, avatarUrl, textColor = '#334155') {
  const safeName = name || 'Author';
  const imgTag = avatarUrl
    ? `<img src="${avatarUrl}" alt="${safeName}" style="width:22px; height:22px; border-radius:50%; object-fit:cover; border:1px solid #29a3e5; flex-shrink:0;">`
    : `<span style="width:22px; height:22px; border-radius:50%; background:#29a3e5; color:#07111e; font-weight:800; font-size:0.7rem; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${safeName.charAt(0).toUpperCase()}</span>`;

  return `
    <span style="display:inline-flex; align-items:center; gap:6px; color:${textColor}; font-weight:600;">
      ${imgTag}
      <span>${safeName}</span>
    </span>
  `;
}

async function loadCommunityArticles() {
  const { data: dbArticles } = await supabaseClient
    .from('articles')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  if (!dbArticles || dbArticles.length === 0) return;

  const defaultImg = 'https://wikimedia.org';

  if (typeof articles !== 'undefined' && typeof displayArticles === 'function') {
    [...dbArticles].reverse().forEach((item, index) => {
      const readTime = Math.max(1, Math.ceil(item.content.split(' ').length / 200)) + ' min read';
      const formattedDate = new Date(item.created_at).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      });

      articles.unshift({
        id: 1000 + index,
        dbId: item.id,
        authorId: item.user_id,
        authorName: item.author_name,
        authorAvatar: item.author_avatar,
        title: item.title,
        category: item.category,
        image: item.image_url || defaultImg,
        date: formattedDate + ' · By ' + item.author_name,
        readTime: readTime,
        description: item.summary,
        problem: item.summary,
        research: item.content,
        findings: ['Published by ' + item.author_name + ' on INNOVATE.'],
        importance: 'Community-contributed research and insights.',
        next: 'Explore related topics across the platform.',
        sourceName: item.author_name + ' (INNOVATE Author)',
        sourceUrl: ''
      });
    });
    displayArticles();
  }

  const researchGrid = document.querySelector('.research-grid');
  if (researchGrid) {
    const cardsHtml = dbArticles.map(item => {
      const readTime = Math.max(1, Math.ceil(item.content.split(' ').length / 200)) + ' min read';
      const encoded = encodeURIComponent(JSON.stringify(item));
      const authorBadge = getAuthorBadgeHtml(item.author_name, item.author_avatar, '#070B18');

      return `
        <article class="article-card" style="cursor:pointer;" onclick="openHomeArticleModal('${encoded}')">
          <div class="article-image">
            <img src="${item.image_url || defaultImg}" alt="${item.title}" loading="lazy">
          </div>
          <div class="article-content">
            <span class="article-category ${item.category.toLowerCase()}">${item.category}</span>
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
            <div class="article-meta" style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              ${authorBadge}
              <span>${readTime}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    researchGrid.insertAdjacentHTML('afterbegin', cardsHtml);
  }
}

function openArticle(id) {
    const article = articles.find(item => item.id === Number(id));
    if (!article || !modalContent || !articleModal) return;
    const findingsHTML = article.findings.map(item => `
        <li>${escapeHTML(item)}</li>
    `).join("");

    const sourceHTML = article.authorId && typeof getAuthorBadgeHtml === "function"
        ? getAuthorBadgeHtml(article.authorId, article.authorName, article.authorAvatar, "#070B18")
        : (article.sourceUrl
            ? `<a href="${escapeHTML(article.sourceUrl)}"
                  target="_blank"
                  rel="noopener noreferrer">
                  ${escapeHTML(article.sourceName)}
               </a>`
            : escapeHTML(article.sourceName));

    modalContent.innerHTML = `
        <span class="article-category modal-category ${article.category.toLowerCase()}">
            ${escapeHTML(article.category)}
        </span>

        <h2 class="modal-title" id="modal-title" style="overflow-wrap:anywhere;">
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

        <div class="modal-body" style="overflow-wrap:anywhere; word-break:break-word;">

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
            <strong>Author / Source:</strong> ${sourceHTML}
        </div>
        <div id="explore-comments-box"></div>
    `;
    articleModal.classList.add("active");
    articleModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModal?.focus();

    if (typeof renderIgCommentsSection === "function") {
        renderIgCommentsSection("explore-comments-box", article.dbId || article.id);
    }
}

function getAuthorBadgeHtml(userId, name, avatarUrl, textColor = '#334155') {
  const safeName = name || 'Author';
  const imgTag = avatarUrl
    ? `<img src="${avatarUrl}" alt="${safeName}" style="width:22px; height:22px; border-radius:50%; object-fit:cover; border:1px solid #29a3e5; flex-shrink:0;">`
    : `<span style="width:22px; height:22px; border-radius:50%; background:#29a3e5; color:#07111e; font-weight:800; font-size:0.7rem; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${safeName.charAt(0).toUpperCase()}</span>`;

  return `
    <span onclick="event.stopPropagation(); openAuthorProfileModal('${userId}', '${safeName.replace(/'/g, "\\'")}', '${avatarUrl || ''}')" title="View ${safeName}'s profile" style="display:inline-flex; align-items:center; gap:6px; color:${textColor}; font-weight:600; cursor:pointer; text-decoration:underline; text-decoration-color:rgba(41,163,229,0.5); text-underline-offset:3px;">
      ${imgTag}
      <span>${safeName}</span>
    </span>
  `;
}

async function openAuthorProfileModal(userId, fallbackName, fallbackAvatar) {
  const old = document.getElementById('author-profile-modal');
  if (old) old.remove();

  const { data: profile } = await supabaseClient
    .from('profiles')
    .select('full_name, bio, avatar_url')
    .eq('id', userId)
    .maybeSingle();

  const { count } = await supabaseClient
    .from('articles')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId);

  const name = profile?.full_name || fallbackName || 'INNOVATE Author';
  const bio = profile?.bio || 'Researcher & contributor on INNOVATE.';
  const avatarUrl = profile?.avatar_url || fallbackAvatar;

  const avatarLargeHtml = avatarUrl
    ? `<img src="${avatarUrl}" alt="${name}" style="width:76px; height:76px; border-radius:50%; object-fit:cover; border:2.5px solid #29a3e5; margin:0 auto 14px; display:block;">`
    : `<div style="width:76px; height:76px; border-radius:50%; background:#29a3e5; color:#07111e; font-weight:800; font-size:1.8rem; display:flex; align-items:center; justify-content:center; margin:0 auto 14px;">${name.charAt(0).toUpperCase()}</div>`;

  document.body.insertAdjacentHTML('beforeend', `
    <div id="author-profile-modal" onclick="if(event.target===this)this.remove()" style="position:fixed; inset:0; background:rgba(7,17,30,0.85); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; padding:20px; z-index:10000;">
      <div style="background:#0b192c; border:1px solid #162a45; border-radius:20px; max-width:420px; width:100%; padding:36px 28px; color:#ffffff; text-align:center; position:relative; box-shadow:0 20px 45px rgba(0,0,0,0.6);">
        <button onclick="document.getElementById('author-profile-modal').remove()" style="position:absolute; top:16px; right:16px; background:transparent; border:1px solid #162a45; color:#ffffff; width:34px; height:34px; border-radius:50%; cursor:pointer; font-size:1rem;">✕</button>
        ${avatarLargeHtml}
        <span style="display:inline-block; border:1px solid #29a3e5; color:#29a3e5; font-size:0.68rem; font-weight:700; letter-spacing:2px; text-transform:uppercase; padding:4px 12px; border-radius:999px; margin-bottom:10px;">INNOVATE AUTHOR</span>
        <h3 style="font-size:1.5rem; font-weight:700; margin-bottom:8px;">${name}</h3>
        <p style="color:#b0bec5; font-size:0.95rem; line-height:1.6; margin-bottom:20px;">${bio}</p>
        <div style="background:#07111e; border:1px solid #162a45; border-radius:12px; padding:12px; font-size:0.85rem; color:#94a3b8;">
          Published Articles: <strong style="color:#29a3e5;">${count || 0}</strong>
        </div>
      </div>
    </div>
  `);
}

async function loadCommunityArticles() {
  const { data: dbArticles } = await supabaseClient
    .from('articles')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  if (!dbArticles || dbArticles.length === 0) return;

  const defaultImg = 'https://wikimedia.org';

  if (typeof articles !== 'undefined' && typeof displayArticles === 'function') {
    [...dbArticles].reverse().forEach((item, index) => {
      const readTime = Math.max(1, Math.ceil(item.content.split(' ').length / 200)) + ' min read';
      const formattedDate = new Date(item.created_at).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      });

      articles.unshift({
        id: 1000 + index,
        title: item.title,
        category: item.category,
        image: item.image_url || defaultImg,
        date: formattedDate + ' · By ' + item.author_name,
        readTime: readTime,
        description: item.summary,
        problem: item.summary,
        research: item.content,
        findings: ['Published by ' + item.author_name + ' on INNOVATE.'],
        importance: 'Community-contributed research and insights.',
        next: 'Explore related topics across the platform.',
        sourceName: item.author_name + ' (INNOVATE Author)',
        sourceUrl: ''
      });
    });
    displayArticles();
  }

  const researchGrid = document.querySelector('.research-grid');
  if (researchGrid) {
    const cardsHtml = dbArticles.map(item => {
      const readTime = Math.max(1, Math.ceil(item.content.split(' ').length / 200)) + ' min read';
      const encoded = encodeURIComponent(JSON.stringify(item));
      const authorBadge = getAuthorBadgeHtml(item.user_id, item.author_name, item.author_avatar, '#070B18');

      return `
        <article class="article-card" style="cursor:pointer;" onclick="openHomeArticleModal('${encoded}')">
          <div class="article-image">
            <img src="${item.image_url || defaultImg}" alt="${item.title}" loading="lazy">
          </div>
          <div class="article-content">
            <span class="article-category ${item.category.toLowerCase()}">${item.category}</span>
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
            <div class="article-meta" style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              ${authorBadge}
              <span>${readTime}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    researchGrid.insertAdjacentHTML('afterbegin', cardsHtml);
  }
}

async function openHomeArticleModal(encoded) {
  const item = JSON.parse(decodeURIComponent(encoded));
  const old = document.getElementById('home-article-modal');
  if (old) old.remove();

  const { data: { session } } = await supabaseClient.auth.getSession();
  const isOwner = session && session.user && session.user.id === item.user_id;

  const authorBadge = getAuthorBadgeHtml(item.user_id, item.author_name, item.author_avatar, '#ffffff');
  const deleteBtnHtml = isOwner
    ? `<button onclick="deletePublicArticle('${item.id}')" style="margin-top:16px; background:rgba(239,68,68,0.15); border:1px solid #ef4444; color:#fca5a5; padding:9px 18px; border-radius:999px; font-size:0.82rem; font-weight:600; cursor:pointer;">Delete My Article</button>`
    : '';

  const coverImgHtml = item.image_url
    ? `<img src="${item.image_url}" alt="${item.title}" style="width:100%; max-height:260px; object-fit:cover; border-radius:14px; margin-bottom:18px;">`
    : '';

  document.body.insertAdjacentHTML('beforeend', `
    <div id="home-article-modal" onclick="if(event.target===this)this.remove()" style="position:fixed; inset:0; background:rgba(7,17,30,0.85); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; padding:20px; z-index:9999;">
      <div style="background:#0b192c; border:1px solid #162a45; border-radius:20px; max-width:680px; width:100%; max-height:85vh; overflow-y:auto; overflow-x:hidden; padding:36px; color:#ffffff; position:relative;">
        <button onclick="document.getElementById('home-article-modal').remove()" style="position:absolute; top:20px; right:20px; background:transparent; border:1px solid #162a45; color:#ffffff; width:36px; height:36px; border-radius:50%; cursor:pointer; font-size:1.1rem;">✕</button>
        <span style="color:#29a3e5; font-size:0.75rem; font-weight:700; letter-spacing:1.5px; text-transform:uppercase;">${item.category}</span>
        <h2 style="font-size:1.8rem; margin:10px 0 12px; overflow-wrap:anywhere;">${item.title}</h2>
        <div style="display:flex; align-items:center; gap:10px; color:#94a3b8; font-size:0.9rem; margin-bottom:20px; padding-bottom:16px; border-bottom:1px solid #162a45;">
          <span>Published by</span>
          ${authorBadge}
        </div>
        ${coverImgHtml}
        <p style="color:#e2e8f0; font-size:1rem; line-height:1.75; white-space:pre-line; overflow-wrap:anywhere; word-break:break-word;">${item.content}</p>
        ${deleteBtnHtml}
        <div id="home-comments-box"></div>
      </div>
    </div>
  `);

  if (typeof renderIgCommentsSection === 'function') {
    renderIgCommentsSection('home-comments-box', item.id);
  }
}


async function deletePublicArticle(id) {
  if (!confirm('Delete this article permanently?')) return;

  const { error } = await supabaseClient
    .from('articles')
    .delete()
    .eq('id', id);

  if (!error) {
    document.getElementById('home-article-modal')?.remove();
    window.location.reload();
  }
}
async function renderIgCommentsSection(containerId, articleId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const { data: { session } } = await supabaseClient.auth.getSession();
  const currentUserId = session?.user?.id || null;

  const { data: comments } = await supabaseClient
    .from('comments')
    .select('*')
    .eq('article_id', String(articleId))
    .order('created_at', { ascending: true });

  const commentsHtml = (comments && comments.length > 0)
    ? comments.map(c => {
        const avatar = c.author_avatar
          ? `<img src="${c.author_avatar}" alt="${c.author_name}" style="width:32px; height:32px; border-radius:50%; object-fit:cover; flex-shrink:0;">`
          : `<div style="width:32px; height:32px; border-radius:50%; background:#29a3e5; color:#07111e; font-weight:800; font-size:0.8rem; display:flex; align-items:center; justify-content:center; flex-shrink:0;">${(c.author_name || 'U').charAt(0).toUpperCase()}</div>`;

        const timeAgo = new Date(c.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const deleteLink = currentUserId === c.user_id
          ? `<button type="button" onclick="deleteIgComment('${c.id}', '${containerId}', '${articleId}')" style="background:none; border:none; color:#ef4444; font-size:0.75rem; font-weight:600; cursor:pointer; margin-left:8px;">Delete</button>`
          : '';

        return `
          <div style="display:flex; align-items:flex-start; gap:10px; padding:10px 0; border-bottom:1px solid rgba(148,163,184,0.15);">
            <span onclick="openAuthorProfileModal('${c.user_id}', '${(c.author_name || 'User').replace(/'/g, "\\'")}', '${c.author_avatar || ''}')" style="cursor:pointer;">
              ${avatar}
            </span>
            <div style="flex:1; min-width:0; font-size:0.9rem; line-height:1.45;">
              <div>
                <strong onclick="openAuthorProfileModal('${c.user_id}', '${(c.author_name || 'User').replace(/'/g, "\\'")}', '${c.author_avatar || ''}')" style="cursor:pointer; margin-right:6px;">${c.author_name}</strong>
                <span>${c.content}</span>
              </div>
              <div style="font-size:0.75rem; color:#94a3b8; margin-top:4px;">
                <span>${timeAgo}</span>
                ${deleteLink}
              </div>
            </div>
          </div>
        `;
      }).join('')
    : '<p style="font-size:0.85rem; color:#94a3b8; padding:12px 0;">No comments yet. Be the first to share your thoughts!</p>';

  const inputFormHtml = session
    ? `
      <form onsubmit="submitIgComment(event, '${containerId}', '${articleId}')" style="display:flex; align-items:center; gap:10px; margin-top:14px;">
        <input type="text" id="input-${containerId}" placeholder="Add a comment..." required style="flex:1; padding:10px 16px; border-radius:999px; border:1px solid #cbd5e1; font-size:0.88rem; outline:none;" />
        <button type="submit" style="background:none; border:none; color:#29a3e5; font-weight:700; font-size:0.9rem; cursor:pointer; padding:6px 10px;">Post</button>
      </form>
    `
    : `<p style="font-size:0.85rem; color:#94a3b8; margin-top:12px;"><a href="login.html" style="color:#29a3e5; font-weight:700; text-decoration:underline;">Log in</a> to post a comment.</p>`;

  container.innerHTML = `
    <div style="margin-top:24px; padding-top:20px; border-top:1px solid rgba(148,163,184,0.25);">
      <h4 style="font-size:0.95rem; font-weight:700; margin-bottom:8px;">Comments (${comments ? comments.length : 0})</h4>
      <div style="max-height:240px; overflow-y:auto;">${commentsHtml}</div>
      ${inputFormHtml}
    </div>
  `;
}

async function submitIgComment(event, containerId, articleId) {
  event.preventDefault();
  const input = document.getElementById('input-' + containerId);
  const text = input.value.trim();
  if (!text) return;

  const { data: { session } } = await supabaseClient.auth.getSession();
  if (!session) return;

  const { data: profile } = await supabaseClient
    .from('profiles')
    .select('full_name, avatar_url')
    .eq('id', session.user.id)
    .maybeSingle();

  const name = profile?.full_name || session.user.user_metadata?.full_name || session.user.email.split('@')[0];
  const avatar = profile?.avatar_url || session.user.user_metadata?.avatar_url || '';

  input.disabled = true;

  await supabaseClient.from('comments').insert([{
    article_id: String(articleId),
    user_id: session.user.id,
    author_name: name,
    author_avatar: avatar,
    content: text
  }]);

  renderIgCommentsSection(containerId, articleId);
}

async function deleteIgComment(commentId, containerId, articleId) {
  await supabaseClient.from('comments').delete().eq('id', commentId);
  renderIgCommentsSection(containerId, articleId);
}

loadCommunityArticles();
