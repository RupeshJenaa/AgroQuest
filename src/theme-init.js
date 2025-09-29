// Theme initialization script - place this in index.html <head> or run immediately
(function() {
  // Get saved theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  
  // Determine if dark mode should be applied
  let isDark = false;
  
  if (savedTheme === 'dark') {
    isDark = true;
  } else if (savedTheme === 'system' || !savedTheme) {
    // Default to system preference if no saved theme
    isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  
  // Apply theme immediately to prevent flash
  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
})();