// Simple Theme Toggle for Spark Que Tech Solutions
// Handles light/dark mode switching

(function() {
    'use strict';
    
    // Get saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.classList.add(savedTheme);
    
    // Wait for DOM to load
    document.addEventListener('DOMContentLoaded', function() {
        const themeToggle = document.getElementById('theme-toggle');
        
        if (themeToggle) {
            themeToggle.addEventListener('click', function() {
                const html = document.documentElement;
                const currentTheme = html.classList.contains('dark') ? 'dark' : 'light';
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                
                // Update classes
                html.classList.remove('dark', 'light');
                html.classList.add(newTheme);
                
                // Save to localStorage
                localStorage.setItem('theme', newTheme);
                
                console.log('Theme changed to:', newTheme);
            });
        }
    });
})();