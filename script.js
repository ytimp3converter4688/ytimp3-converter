/**
 * ytimp3 converter - Main JavaScript
 * Frontend demo with fake loading animation
 * No actual conversion logic - UI demonstration only
 */

// ============================================
// DOM Elements
// ============================================
const videoUrlInput = document.getElementById('videoUrl');
const pasteBtn = document.getElementById('pasteBtn');
const convertBtn = document.getElementById('convertBtn');
const loadingSection = document.getElementById('loadingSection');
const progressBar = document.getElementById('progressBar');
const loadingText = document.querySelector('.loading-text');
const formatSection = document.getElementById('formatSection');
const resultSection = document.getElementById('resultSection');
const resultTitle = document.getElementById('resultTitle');
const resultFormat = document.getElementById('resultFormat');
const downloadBtn = document.getElementById('downloadBtn');
const legalCheckbox = document.getElementById('legalCheckbox');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// ============================================
// State
// ============================================
let selectedFormat = null;
let isConverting = false;

// Demo video titles for fake results
const demoTitles = [
    "Amazing Nature Documentary - Wildlife in 4K",
    "Best Relaxing Music - Peaceful Piano",
    "Top 10 Travel Destinations 2026",
    "Coding Tutorial - JavaScript Basics",
    "Funny Cat Compilation - Cute Moments",
    "Workout Music Mix - Gym Motivation",
    "Cooking Masterclass - Italian Recipes",
    "Tech Review - Latest Gadgets"
];

// Format display names
const formatNames = {
    'mp3-128': 'MP3 - 128kbps',
    'mp3-320': 'MP3 - 320kbps',
    'mp4-360': 'MP4 - 360p',
    'mp4-720': 'MP4 - 720p'
};

// ============================================
// Utility Functions
// ============================================

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {number} duration - Duration in milliseconds
 */
function showToast(message, duration = 3000) {
    toastMessage.textContent = message;
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, duration);
}

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} - Is valid URL
 */
function isValidUrl(url) {
    if (!url || url.trim() === '') return false;
    
    // Basic URL validation
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    return urlPattern.test(url.trim());
}

/**
 * Generate random demo title
 * @returns {string} - Random title
 */
function getRandomTitle() {
    return demoTitles[Math.floor(Math.random() * demoTitles.length)];
}

/**
 * Format file size based on format
 * @param {string} format - Selected format
 * @returns {string} - Formatted size
 */
function getFileSize(format) {
    const sizes = {
        'mp3-128': '~2.8 MB',
        'mp3-320': '~6.5 MB',
        'mp4-360': '~12 MB',
        'mp4-720': '~28 MB'
    };
    return sizes[format] || '~3 MB';
}

// ============================================
// Event Handlers
// ============================================

/**
 * Handle paste button click
 */
pasteBtn.addEventListener('click', async () => {
    try {
        const text = await navigator.clipboard.readText();
        videoUrlInput.value = text;
        videoUrlInput.focus();
        showToast('Link pasted from clipboard');
    } catch (err) {
        // Fallback for browsers that don't support clipboard API
        showToast('Please paste manually (Ctrl+V)');
        videoUrlInput.focus();
    }
});

/**
 * Handle convert button click
 */
convertBtn.addEventListener('click', async () => {
    const url = videoUrlInput.value.trim();
    
    // Validation
    if (!url) {
        showToast('Please enter a video URL');
        videoUrlInput.focus();
        return;
    }
    
    if (!isValidUrl(url)) {
        showToast('Please enter a valid URL');
        videoUrlInput.focus();
        return;
    }
    
    // Check legal checkbox
    if (!legalCheckbox.checked) {
        showToast('Please confirm you have rights to this content');
        document.getElementById('legal').scrollIntoView({ behavior: 'smooth' });
        return;
    }
    
    // Start conversion process
    startConversion();
});

/**
 * Handle Enter key in input
 */
videoUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertBtn.click();
    }
});

/**
 * Handle format card selection
 */
document.querySelectorAll('.format-card').forEach(card => {
    card.addEventListener('click', () => {
        // Remove previous selection
        document.querySelectorAll('.format-card').forEach(c => c.classList.remove('selected'));
        
        // Add selection to clicked card
        card.classList.add('selected');
        
        // Store selected format
        selectedFormat = card.dataset.format;
        
        // Show result preview
        showResultPreview();
    });
});

/**
 * Handle download button click
 */
downloadBtn.addEventListener('click', () => {
    showToast('Demo: Download would start here');
});

/**
 * Handle legal checkbox change
 */
legalCheckbox.addEventListener('change', () => {
    const checkboxWrapper = document.querySelector('.checkbox-wrapper');
    if (legalCheckbox.checked) {
        checkboxWrapper.classList.add('checked');
    } else {
        checkboxWrapper.classList.remove('checked');
    }
});

/**
 * Handle mobile menu toggle
 */
mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

/**
 * Close mobile menu when clicking a link
 */
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// ============================================
// Conversion Process
// ============================================

/**
 * Start fake conversion process
 */
function startConversion() {
    if (isConverting) return;
    
    isConverting = true;
    
    // Reset UI
    formatSection.classList.remove('active');
    resultSection.classList.remove('active');
    document.querySelectorAll('.format-card').forEach(c => c.classList.remove('selected'));
    selectedFormat = null;
    
    // Show loading
    loadingSection.classList.add('active');
    convertBtn.disabled = true;
    convertBtn.querySelector('.btn-text').textContent = 'Converting...';
    
    // Simulate progress
    simulateProgress();
}

/**
 * Simulate loading progress
 */
function simulateProgress() {
    const stages = [
        { progress: 15, text: 'Analyzing video...', delay: 800 },
        { progress: 35, text: 'Fetching video info...', delay: 1000 },
        { progress: 55, text: 'Processing video...', delay: 1200 },
        { progress: 75, text: 'Converting to selected format...', delay: 1000 },
        { progress: 90, text: 'Finalizing...', delay: 800 },
        { progress: 100, text: 'Complete!', delay: 500 }
    ];
    
    let currentStage = 0;
    
    function updateStage() {
        if (currentStage >= stages.length) {
            // Show format selection
            setTimeout(() => {
                loadingSection.classList.remove('active');
                formatSection.classList.add('active');
                formatSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Reset button
                convertBtn.disabled = false;
                convertBtn.querySelector('.btn-text').textContent = 'Convert';
                isConverting = false;
            }, 300);
            return;
        }
        
        const stage = stages[currentStage];
        progressBar.style.width = stage.progress + '%';
        loadingText.textContent = stage.text;
        
        currentStage++;
        setTimeout(updateStage, stage.delay);
    }
    
    updateStage();
}

/**
 * Show result preview
 */
function showResultPreview() {
    if (!selectedFormat) return;
    
    // Update result info
    resultTitle.textContent = getRandomTitle();
    resultFormat.textContent = formatNames[selectedFormat];
    document.querySelector('.result-size').textContent = getFileSize(selectedFormat);
    
    // Show result section
    resultSection.classList.add('active');
    
    // Scroll to result
    setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
    
    showToast('Conversion ready! Click download to save.');
}

// ============================================
// Smooth Scroll for Navigation
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Input Focus Effects
// ============================================

videoUrlInput.addEventListener('focus', () => {
    document.querySelector('.converter-box').style.boxShadow = '0 8px 32px rgba(255, 71, 87, 0.15)';
});

videoUrlInput.addEventListener('blur', () => {
    document.querySelector('.converter-box').style.boxShadow = '';
});

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Focus input on page load (desktop only)
    if (window.innerWidth > 768) {
        videoUrlInput.focus();
    }
    
    console.log('🎵 ytimp3 converter - Frontend Demo');
    console.log('⚠️ This is a UI demonstration only. No actual conversions are performed.');
});

// ============================================
// Keyboard Shortcuts
// ============================================

document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + V to focus input and paste
    if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        videoUrlInput.focus();
    }
    
    // Escape to close mobile menu
    if (e.key === 'Escape') {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
});

// ============================================
// Service Worker Registration (Optional PWA)
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable PWA functionality
        // navigator.serviceWorker.register('/sw.js');
    });
}
