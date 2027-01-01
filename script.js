(() => {
  const key = 'spoon-knife-theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;

  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch {
    // Storage may be blocked. Keep any selection in memory instead.
  }

  function currentTheme() {
    return preference || (system.matches ? 'dark' : 'light');
  }

  // Set the palette before the stylesheet and body are rendered.
  root.dataset.theme = currentTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('#theme-toggle');
    const label = button.querySelector('span');

    function render() {
      const theme = currentTheme();
      root.dataset.theme = theme;
      label.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    }

    button.addEventListener('click', () => {
      preference = currentTheme() === 'dark' ? 'light' : 'dark';
      render();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // The selection still applies for this page.
      }
    });

    render();
    button.hidden = false;

    if (typeof system.addEventListener === 'function') {
      system.addEventListener('change', render);
    } else if (typeof system.addListener === 'function') {
      system.addListener(render);
    }

    // Show the GIF only after a successful load, including cached images.
    const image = document.querySelector('#octocat');
    image.addEventListener('load', () => { image.hidden = false; });
    if (image.naturalWidth) image.hidden = false;
  });
})();
