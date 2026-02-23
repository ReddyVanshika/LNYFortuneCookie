let fortunes = [];
let currentFortune = '';

// Load fortunes from the text file
async function loadFortunes() {
        fortunes = [
            "A pleasant surprise is waiting for you in the coming year!",
            "Your hard work will soon pay off in unexpected ways.",
            "New opportunities will present themselves this year.",
            "A year of prosperity and good health awaits you!",
            "Your creativity will lead you to exciting new opportunities.",
            "Success is on the horizon - keep moving forward!",
            "A wonderful surprise will brighten your year ahead.",
            "Your hard work will be recognized and rewarded soon.",
            "New friendships will bring joy and laughter into your life.",
            "An unexpected adventure will change your perspective.",
            "Your wisdom will guide others through challenging times.",
            "Fortune favors the bold - take that leap of faith!",
            "A long-awaited dream will finally come true this year.",
            "Your kindness will return to you tenfold.",
            "Great things come to those who persevere - stay strong!",
            "A financial breakthrough is coming your way.",
            "Love and harmony will fill your home this year.",
            "Your innovative ideas will inspire those around you.",
            "An important decision you make will lead to success.",
            "Joy and laughter will be abundant in the months ahead.",
            "Your positive energy will attract wonderful opportunities.",
            "A mentor will appear when you need guidance most.",
            "This year brings new beginnings and fresh starts."
        ];
}

// Get random fortune
function getRandomFortune() {
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    return fortunes[randomIndex];
}

// Break the cookie and show fortune
function breakCookie() {
    const cookie = document.getElementById('fortune-cookie');
    const fortuneDisplay = document.getElementById('fortune-display');
    const fortuneText = document.getElementById('fortune-text');
    const instruction = document.querySelector('.instruction');
    
    // Crack the cookie
    cookie.classList.add('cracked');
    
    // Remove click listener
    cookie.style.cursor = 'default';
    cookie.onclick = null;
    
    // Hide instruction
    instruction.classList.add('hidden');
    
    // Get and display random fortune
    currentFortune = getRandomFortune();
    fortuneText.textContent = currentFortune;
    
    // Show fortune display after animation
    setTimeout(() => {
        fortuneDisplay.classList.remove('hidden');
        fortuneDisplay.classList.add('show');
    }, 600);
}

// Submit email
function submitEmail() {
    const emailInput = document.getElementById('email-input');
    const submissionMessage = document.getElementById('submission-message');
    const resetSection = document.getElementById('reset-section');
    const email = emailInput.value.trim();
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const microsoftEmailRegex = /^[^\s@]+@microsoft\.com$/i;
    
    if (!email) {
        showMessage('Please enter your email address.', 'error');
        return;
    }
    
    if (!emailRegex.test(email)) {
        showMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    if (!microsoftEmailRegex.test(email)) {
        showMessage('Please use your Microsoft email address (@microsoft.com).', 'error');
        return;
    }
    
    // Simulate successful submission
    showMessage('✓ Thank you! Your fortune has been locked in.', 'success');
    emailInput.disabled = true;
    document.getElementById('submit-btn').disabled = true;
    
    // Show reset button
    setTimeout(() => {
        resetSection.classList.remove('hidden');
    }, 1000);
    
    // Log to console (in production, this would send to a server)
    console.log('Submitted:', {
        email: email,
        fortune: currentFortune,
        timestamp: new Date().toISOString()
    });
}

// Show submission message
function showMessage(message, type) {
    const submissionMessage = document.getElementById('submission-message');
    submissionMessage.textContent = message;
    submissionMessage.className = `submission-message ${type}`;
    submissionMessage.classList.remove('hidden');
}

// Reset the cookie for another fortune
function resetCookie() {
    location.reload();
}

// Allow Enter key to submit
document.addEventListener('DOMContentLoaded', () => {
    loadFortunes();
    
    const cookie = document.getElementById('fortune-cookie');
    cookie.onclick = breakCookie;
    
    const emailInput = document.getElementById('email-input');
    emailInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            submitEmail();
        }
    });
});