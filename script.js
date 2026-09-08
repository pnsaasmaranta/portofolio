document.addEventListener("DOMContentLoaded", () => {
    // 1. Logika Mode Gelap / Terang (Dark / Light Mode Toggle)
    const themeToggleBtn = document.getElementById('theme-toggle');

    function updateThemeUI(isDark) {
        if (isDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            if (themeToggleBtn) {
                themeToggleBtn.innerHTML = `<i data-lucide="sun" class="w-4 h-4"></i>`;
            }
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            if (themeToggleBtn) {
                themeToggleBtn.innerHTML = `<i data-lucide="moon" class="w-4 h-4"></i>`;
            }
        }
        
        // Re-render ikon Lucide setelah berganti mode
        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }

    // Cek mode tersimpan di browser
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        updateThemeUI(true);
    } else {
        updateThemeUI(false);
    }

    // Event listener saat tombol toggle diklik
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isCurrentlyDark = document.documentElement.classList.contains('dark');
            updateThemeUI(!isCurrentlyDark);
        });
    }

    // 2. Typing Effect pada Section Beranda
    const words = ["Berdampak.", "Inovatif.", "Kolaboratif."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById("typing-text");

    function typeEffect() {
        if (!typingElement) return;

        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 60 : 120;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 400;
        }

        setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();
});