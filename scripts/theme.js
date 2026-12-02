(() => {
  const STORAGE_KEY = 'dct-theme';
  const root = document.documentElement;

  const getPreferredTheme = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';
  };

  const updateToggleButton = (theme) => {
    const btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;

    const isLight = theme === 'light';
    btn.setAttribute('aria-pressed', String(isLight));
    btn.setAttribute(
      'aria-label',
      isLight ? 'Alternar para tema escuro' : 'Alternar para tema claro'
    );

    const label = btn.querySelector('[data-theme-label]');
    const sunIcon = btn.querySelector('[data-icon-sun]');
    const moonIcon = btn.querySelector('[data-icon-moon]');

    if (label) {
      label.textContent = isLight ? 'Escuro' : 'Claro';
    }
    if (sunIcon && moonIcon) {
      sunIcon.style.display = isLight ? 'none' : 'inline-block';
      moonIcon.style.display = isLight ? 'inline-block' : 'none';
    }
  };

  const applyTheme = (theme, persist = false) => {
    root.setAttribute('data-theme', theme);
    if (persist) {
      localStorage.setItem(STORAGE_KEY, theme);
    }
    updateToggleButton(theme);
  };

  document.addEventListener('DOMContentLoaded', () => {
    const current = root.getAttribute('data-theme') || getPreferredTheme();
    applyTheme(current, false);

    const btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next, true);
      });
    }
  });
})();
