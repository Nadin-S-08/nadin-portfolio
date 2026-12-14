/**
 * Live GitHub Repository Fetcher (@Nadin-S-08)
 * - Fetches actual public repositories from GitHub REST API
 * - Never fabricates or uses fake/placeholder projects
 * - Opens #project-modal with real README content, stats, and optional Live Demo
 */
(function () {
  const grid = document.getElementById("github-projects-grid");
  if (!grid) return;

  const cfg = window.NADIN_CONFIG || {};
  const username = cfg.githubUsername || "Nadin-S-08";
  const profileUrl = cfg.githubUrl || `https://github.com/${username}`;

  const modal = document.getElementById("project-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalDoneBtn = document.getElementById("modal-done-btn");

  const mStatus = document.getElementById("modal-status");
  const mTitle = document.getElementById("modal-title");
  const mSubtitle = document.getElementById("modal-subtitle");
  const mDesc = document.getElementById("modal-description");
  const mStats = document.getElementById("modal-stats");
  const mReadme = document.getElementById("modal-readme");
  const mScreenshotWrap = document.getElementById("modal-screenshot-wrap");
  const mScreenshot = document.getElementById("modal-screenshot");
  const mGithubLink = document.getElementById("modal-github-link");
  const mDemoLink = document.getElementById("modal-demo-link");

  let lastFocused = null;
  let reposCache = [];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isSafeHttpUrl(url) {
    if (!url || typeof url !== "string") return false;
    try {
      const parsed = new URL(url.trim());
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  }

  function extractFirstImageFromReadme(markdown, repoName, defaultBranch) {
    if (!markdown) return null;
    const mdMatch = markdown.match(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/);
    const htmlMatch = markdown.match(/<img[^>]+src=["']([^"']+)["']/i);
    const rawUrl = (mdMatch && mdMatch[1]) || (htmlMatch && htmlMatch[1]) || null;
    if (!rawUrl) return null;

    if (isSafeHttpUrl(rawUrl)) return rawUrl;
    const cleanPath = rawUrl.replace(/^\.?\//, "");
    return `https://raw.githubusercontent.com/${username}/${repoName}/${defaultBranch || "main"}/${cleanPath}`;
  }

  async function openRepoModal(repo) {
    if (!modal || !repo) return;
    lastFocused = document.activeElement;

    mStatus.textContent = repo.language ? `LANGUAGE // ${repo.language.toUpperCase()}` : "GITHUB REPOSITORY";
    mTitle.textContent = repo.name;
    mSubtitle.textContent = `@${username} // UPDATED ${new Date(repo.updated_at).toLocaleDateString()}`;
    mDesc.textContent = repo.description || "No description provided in this GitHub repository.";

    mStats.innerHTML = "";
    const statItems = [
      `★ Stars: ${repo.stargazers_count}`,
      `⑂ Forks: ${repo.forks_count}`,
      repo.language ? `Language: ${repo.language}` : "Language: Not specified"
    ];
    statItems.forEach((txt) => {
      const span = document.createElement("span");
      span.textContent = txt;
      mStats.appendChild(span);
    });

    mGithubLink.href = repo.html_url;
    if (isSafeHttpUrl(repo.homepage)) {
      mDemoLink.href = repo.homepage;
      mDemoLink.hidden = false;
    } else {
      mDemoLink.hidden = true;
    }

    mScreenshotWrap.hidden = true;
    mScreenshot.src = "";
    mReadme.textContent = "Fetching README from GitHub...";

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (window.lucide) window.lucide.createIcons();
    modalClose.focus();

    try {
      const res = await fetch(`https://api.github.com/repos/${username}/${encodeURIComponent(repo.name)}/readme`, {
        headers: { Accept: "application/vnd.github.v3.raw" }
      });
      if (!res.ok) {
        mReadme.textContent = "No README.md found in this repository.";
        return;
      }
      const mdText = await res.text();
      const imgUrl = extractFirstImageFromReadme(mdText, repo.name, repo.default_branch);
      if (imgUrl) {
        mScreenshot.src = imgUrl;
        mScreenshotWrap.hidden = false;
      }
      mReadme.textContent = mdText.trim().slice(0, 1800) + (mdText.length > 1800 ? "\n\n... (View full README on GitHub)" : "");
    } catch {
      mReadme.textContent = "Unable to load README preview at this time.";
    }
  }

  function closeRepoModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  if (modalBackdrop) modalBackdrop.addEventListener("click", closeRepoModal);
  if (modalClose) modalClose.addEventListener("click", closeRepoModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeRepoModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeRepoModal();
  });

  function renderRepos(repos) {
    grid.innerHTML = "";

    if (!repos.length) {
      grid.innerHTML = `
        <div class="github-status-card glass-panel">
          <div>
            <p class="mono-tag">NO PUBLIC REPOSITORIES FOUND ON @${escapeHtml(username)} YET.</p>
            <a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn-cyber btn-cyber--ghost btn-sm" style="margin-top:14px;">
              <span class="btn-cyber-content">VISIT GITHUB PROFILE ↗</span>
            </a>
          </div>
        </div>`;
      return;
    }

    repos.forEach((repo, index) => {
      const card = document.createElement("article");
      card.className = "project-card tilt-card ripple-target";
      card.setAttribute("data-cursor", "view");
      card.setAttribute("tabindex", "0");

      const lang = repo.language || "Repository";
      const desc = repo.description || "No description provided in repository.";
      const hasDemo = isSafeHttpUrl(repo.homepage);

      card.innerHTML = `
        <div class="project-visual project-visual--portfolio" data-cursor="view">
          <div class="cyber-radar">
            <div class="radar-ring"></div>
            <div class="radar-ring radar-ring--sm"></div>
            <i data-lucide="folder-git-2" class="radar-icon"></i>
          </div>
          <span class="project-badge project-badge--completed mono-tag">${escapeHtml(lang)}</span>
        </div>
        <div class="project-body">
          <div class="project-meta mono-tag">${String(index + 1).padStart(2, "0")} // GITHUB REPO</div>
          <h3 class="project-title">${escapeHtml(repo.name)}</h3>
          <p class="project-summary">${escapeHtml(desc)}</p>
          <div class="repo-stats">
            <span class="repo-stat-pill"><i data-lucide="star"></i> ${repo.stargazers_count}</span>
            <span class="repo-stat-pill"><i data-lucide="git-fork"></i> ${repo.forks_count}</span>
          </div>
          <div class="project-card-actions">
            <button type="button" class="btn-cyber btn-cyber--primary btn-sm js-view-repo" data-cursor="button">
              <span class="btn-cyber-content">VIEW PROJECT</span>
            </button>
            <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="btn-cyber btn-cyber--ghost btn-sm" data-cursor="button">
              <span class="btn-cyber-content">VIEW ON GITHUB</span>
            </a>
            ${hasDemo ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer" class="btn-cyber btn-cyber--ghost btn-sm" data-cursor="button"><span class="btn-cyber-content">LIVE DEMO</span></a>` : ""}
          </div>
        </div>`;

      const viewBtn = card.querySelector(".js-view-repo");
      viewBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openRepoModal(repo);
      });

      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        openRepoModal(repo);
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openRepoModal(repo);
        }
      });

      grid.appendChild(card);
    });

    if (window.lucide) window.lucide.createIcons();
    if (typeof window.initTiltCards === "function") window.initTiltCards();
  }

  async function fetchGitHubRepos() {
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`);
      if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
      const allRepos = await res.json();
      reposCache = Array.isArray(allRepos) ? allRepos.filter((r) => !r.fork) : [];
      if (!reposCache.length && Array.isArray(allRepos)) {
        reposCache = allRepos;
      }
      renderRepos(reposCache);
    } catch (err) {
      grid.innerHTML = `
        <div class="github-status-card glass-panel">
          <div>
            <p class="mono-tag">UNABLE TO FETCH GITHUB REPOSITORIES RIGHT NOW (${escapeHtml(err.message)}).</p>
            <a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn-cyber btn-cyber--primary btn-sm" style="margin-top:14px;">
              <span class="btn-cyber-content">VIEW REPOSITORIES ON GITHUB ↗</span>
            </a>
          </div>
        </div>`;
    }
  }

  fetchGitHubRepos();
})();
