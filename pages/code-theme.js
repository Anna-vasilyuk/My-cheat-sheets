(() => {
  // 1. Автоматично вставляємо спільні CSS-стилі для всіх .code-example на будь-якій сторінці
  const style = document.createElement("style");
  style.textContent = `
    .code-example {
      background: #0b1120 !important;
      color: #f8fafc !important;
      border: 1px solid #1e293b !important;
      border-radius: 14px !important;
      overflow: hidden !important;
      box-shadow: 0 18px 32px -10px rgba(2, 6, 23, 0.4) !important;
      margin: 18px 0 !important;
      padding: 0 !important;
    }
    .code-example .code-title {
      display: flex !important;
      justify-content: space-between !important;
      align-items: center !important;
      gap: 10px !important;
      padding: 11px 16px !important;
      background: #111827 !important;
      color: #e2e8f0 !important;
      border-bottom: 1px solid #1e293b !important;
      font-weight: 700 !important;
      font-size: 0.92rem !important;
    }
    .code-example .ide-dots {
      display: inline-flex;
      gap: 6px;
      margin-right: 10px;
      flex-shrink: 0;
    }
    .code-example .ide-dots span {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      display: inline-block;
    }
    .code-example pre {
      margin: 0 !important;
      padding: 16px 20px !important;
      background: #090d16 !important;
      border: none !important;
      overflow-x: auto !important;
    }
    .code-example pre code {
      background: transparent !important;
      color: #cbd5e1 !important;
      font-size: 0.88rem !important;
      line-height: 1.6 !important;
    }
    .code-example .ide-copy-btn {
      background: #1e293b;
      color: #94a3b8;
      border: 1px solid #334155;
      border-radius: 6px;
      padding: 3px 10px;
      font-size: 0.76rem;
      font-family: monospace;
      cursor: pointer;
      transition: all 0.15s ease;
      flex-shrink: 0;
    }
    .code-example .ide-copy-btn:hover {
      background: #334155;
      color: #f8fafc;
    }
  `;
  document.head.appendChild(style);

  // 2. Функція безпечної підсвітки синтаксису (не ламає HTML-теги та атрибути)
  function highlightCode(escapedText) {
    return escapedText
      .replace(/(\/\/.*$)/gm, '<span style="color:#64748b;">$1</span>')
      .replace(
        /(&quot;.*?&quot;|".*?"|'.*?'|`.*?`)/g,
        '<span style="color:#86efac;">$1</span>',
      )
      .replace(
        /\b(import|from|export|default|class|extends|function|return|const|let|var|new|super|if|else|async|await)\b/g,
        '<span style="color:#c084fc;">$1</span>',
      )
      .replace(
        /\b(this|props|state|prevState|React|ReactDOM|Component|document|window|console)\b/g,
        '<span style="color:#f472b6;">$1</span>',
      )
      .replace(/\b(\d+)\b/g, '<span style="color:#fbbf24;">$1</span>');
  }

  // 3. Оформлюємо кожен блок .code-example на сторінці
  function applyIdeTheme() {
    document.querySelectorAll(".code-example").forEach((block) => {
      const titleEl = block.querySelector(".code-title");
      const codeEl = block.querySelector("pre code");
      if (!titleEl || !codeEl || titleEl.dataset.ideStyled) return;

      titleEl.dataset.ideStyled = "true";
      const rawTitle = titleEl.textContent.trim();

      titleEl.innerHTML = `
        <div style="display:flex;align-items:center;min-width:0;">
          <span class="ide-dots">
            <span style="background:#ef4444;"></span>
            <span style="background:#f59e0b;"></span>
            <span style="background:#10b981;"></span>
          </span>
          <span style="overflow:hidden;text-overflow:ellipsis;">${rawTitle}</span>
        </div>
        <button type="button" class="ide-copy-btn">Копіювати</button>
      `;

      const copyBtn = titleEl.querySelector(".ide-copy-btn");
      const plainCode = codeEl.textContent;

      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(plainCode);
        copyBtn.textContent = "Скопійовано ✓";
        copyBtn.style.color = "#34d399";
        copyBtn.style.borderColor = "#10b981";
        setTimeout(() => {
          copyBtn.textContent = "Копіювати";
          copyBtn.style.color = "#94a3b8";
          copyBtn.style.borderColor = "#334155";
        }, 1500);
      });

      if (!codeEl.querySelector("span")) {
        codeEl.innerHTML = highlightCode(codeEl.innerHTML);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyIdeTheme);
  } else {
    applyIdeTheme();
  }
})();
