// Celebration Timer
let celebrationStartTime = Date.now();
let timerInterval;

function startCelebrationTimer() {
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const now = Date.now();
    const elapsed = now - celebrationStartTime;
    
    const hours = Math.floor(elapsed / (1000 * 60 * 60));
    const minutes = Math.floor((elapsed % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((elapsed % (1000 * 60)) / 1000);
    
    const timerDisplay = document.getElementById('celebrationTimer');
    timerDisplay.textContent = 
        `${hours.toString().padStart(2, '0')}:` +
        `${minutes.toString().padStart(2, '0')}:` +
        `${seconds.toString().padStart(2, '0')}`;
}

// Letter Animation Setup
function setupLetterAnimations() {
    // Animate "Happy Birthday" letters
    const textParts = document.querySelectorAll('.text-part');
    textParts.forEach((part, index) => {
        part.style.setProperty('--letter-index', index);
    });
    
    // Animate name letters
    const nameLetters = document.querySelectorAll('.name-letter');
    nameLetters.forEach((letter, index) => {
        letter.style.setProperty('--letter-index', index);
    });
}

// Page Navigation with Progress Indicator
function goToPage2() {
    document.getElementById('page1').classList.remove('active');
    document.getElementById('page2').classList.add('active');
    updateProgressIndicator(2);
    initializeGallery();
    showToast('Click on any photo to reveal a special message! 📸');
}

function goToPage3() {
    document.getElementById('page2').classList.remove('active');
    document.getElementById('page3').classList.add('active');
    updateProgressIndicator(3);
    showToast('A heartfelt message just for you! 💌');
}

function goBackToStart() {
    document.getElementById('page2').classList.remove('active');
    document.getElementById('page3').classList.remove('active');
    document.getElementById('page1').classList.add('active');
    updateProgressIndicator(1);
    showToast('Welcome back to the celebration! 🎉');
}

function updateProgressIndicator(pageNumber) {
    const dots = document.querySelectorAll('.progress-dot');
    dots.forEach(dot => {
        dot.classList.remove('active');
        if (parseInt(dot.dataset.page) === pageNumber) {
            dot.classList.add('active');
        }
    });
}

// Horizontal Gallery Functionality - ALL CARDS VISIBLE IN ONE ROW
let currentSlide = 0;
const totalSlides = 3;
let activeCardIndex = null;

function initializeGallery() {
    const galleryTrack = document.getElementById('galleryTrack');
    galleryTrack.innerHTML = '';
    
    const photos = [
        { 
            src: 'photos/pic1.jpg', 
            title: 'Beautiful Smile 😊', 
            message: 'This photo captures your radiant smile that lights up every room. I love how happy you look here! Your positivity is contagious and you always know how to make everyone around you smile. Every time I see this picture, it reminds me of your wonderful spirit and the joy you bring to every moment.',
            icon: 'fas fa-smile-beam'
        },
        { 
            src: 'photos/pic2.jpg', 
            title: 'Fun Times Together 🎉', 
            message: 'Remember this amazing day we spent together? It was filled with laughter and unforgettable moments. You make every moment special with your energy and enthusiasm for life. This memory is one I will cherish forever - the way you light up any gathering with your presence and positivity.',
            icon: 'fas fa-laugh-squint'
        },
        { 
            src: 'photos/pic3.jpg', 
            title: 'Special Celebration 🥳', 
            message: 'Celebrating you is always a joy! Your energy and positivity are absolutely contagious. You deserve all the happiness in the world and more. This photo captures the essence of your beautiful personality - vibrant, warm, and full of life.',
            icon: 'fas fa-birthday-cake'
        }
    ];
    
    photos.forEach((photo, index) => {
        const flipCard = createFlipCard(photo, index);
        galleryTrack.appendChild(flipCard);
    });
    
    // Initialize gallery dots
    updateGalleryDots();
    
    // Show initial message
    updateFlipMessage('Click on a photo to read the message', 'Flip any photo card to reveal a special birthday message!');
}

function createFlipCard(photo, index) {
    const flipCard = document.createElement('div');
    flipCard.className = 'flip-card';
    flipCard.dataset.index = index;
    
    const flipCardInner = document.createElement('div');
    flipCardInner.className = 'flip-card-inner';
    
    // Front of card
    const flipCardFront = document.createElement('div');
    flipCardFront.className = 'flip-card-front';
    
    const img = document.createElement('img');
    img.className = 'flip-card-image';
    img.src = photo.src;
    img.alt = `Memory ${index + 1}`;
    img.onerror = function() {
        this.src = `https://picsum.photos/420/520?random=${index + 10}&blur=1`;
    };
    
    const hint = document.createElement('div');
    hint.className = 'flip-card-hint';
    hint.innerHTML = '<i class="fas fa-hand-point-up"></i> Click to read message';
    
    flipCardFront.appendChild(img);
    flipCardFront.appendChild(hint);
    
    // Back of card
    const flipCardBack = document.createElement('div');
    flipCardBack.className = 'flip-card-back';
    
    const icon = document.createElement('i');
    icon.className = `${photo.icon} flip-card-icon`;
    
    const title = document.createElement('h3');
    title.className = 'flip-card-title';
    title.textContent = photo.title;
    
    const message = document.createElement('p');
    message.className = 'flip-card-message';
    message.textContent = photo.message;
    
    flipCardBack.appendChild(icon);
    flipCardBack.appendChild(title);
    flipCardBack.appendChild(message);
    
    // Assemble
    flipCardInner.appendChild(flipCardFront);
    flipCardInner.appendChild(flipCardBack);
    flipCard.appendChild(flipCardInner);
    
    // Click handler
    flipCard.onclick = function(e) {
        e.stopPropagation();
        
        // Unflip other cards
        document.querySelectorAll('.flip-card').forEach(card => {
            if (card !== this) {
                card.classList.remove('flipped');
            }
        });
        
        // Toggle current card
        this.classList.toggle('flipped');
        
        // Update message display
        if (this.classList.contains('flipped')) {
            updateFlipMessage(photo.title, photo.message);
            activeCardIndex = index;
        } else {
            updateFlipMessage('Click on a photo to read the message', 'Flip any photo card to reveal a special birthday message!');
            activeCardIndex = null;
        }
    };
    
    return flipCard;
}

function updateFlipMessage(title, message) {
    document.getElementById('flipMessageTitle').textContent = title;
    document.getElementById('flipMessageContent').textContent = message;
    
    // Animate the message display
    const messageDisplay = document.getElementById('flipMessageDisplay');
    messageDisplay.style.animation = 'none';
    setTimeout(() => {
        messageDisplay.style.animation = 'messageSlideUp 0.6s ease-out';
    }, 10);
}

function scrollGallery(direction) {
    const galleryTrack = document.getElementById('galleryTrack');
    const flipCards = document.querySelectorAll('.flip-card');
    if (flipCards.length === 0) return;
    
    const cardWidth = flipCards[0].offsetWidth + 40; // width + gap
    
    currentSlide += direction;
    
    // Boundary checks
    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide >= totalSlides) currentSlide = totalSlides - 1;
    
    // Update dots
    updateGalleryDots();
}

function updateGalleryDots() {
    const dots = document.querySelectorAll('.gallery-dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentSlide) {
            dot.classList.add('active');
        }
    });
}

// Enhanced Special Effects
function createConfettiBurst() {
    const confettiContainer = document.getElementById('confetti');
    
    // Clear previous confetti
    const existingConfetti = confettiContainer.querySelectorAll('.confetti');
    existingConfetti.forEach(c => c.remove());
    
    // Create burst effect
    for (let i = 0; i < 200; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Random position at top
            const left = Math.random() * 100;
            confetti.style.left = `${left}%`;
            
            // Random size and color
            const size = 12 + Math.random() * 25;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            
            const colors = ['#ff3399', '#ff66b2', '#ffb6d9', '#ff0066', '#ffd700', '#ff1493', '#00ccff', '#4dffea'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.backgroundColor = color;
            
            // Random shape
            if (Math.random() > 0.5) {
                confetti.style.borderRadius = '50%';
            } else {
                confetti.style.borderRadius = Math.random() > 0.5 ? '0' : '30%';
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            }
            
            // Random animation
            const duration = 3.5 + Math.random() * 5;
            const delay = Math.random() * 2.5;
            confetti.style.animation = `confettiFall ${duration}s linear ${delay}s forwards`;
            
            // Random starting point
            const startY = -50 - Math.random() * 100;
            confetti.style.top = `${startY}px`;
            
            confettiContainer.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => {
                if (confetti.parentNode === confettiContainer) {
                    confetti.remove();
                }
            }, (duration + delay) * 1000);
        }, i * 8);
    }
    
    showToast('Confetti explosion! 🎊', 'success');
}

function createHeartRain() {
    const heartsContainer = document.getElementById('hearts');
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = Math.random() > 0.5 ? '❤️' : '💖';
            
            // Random position
            const left = Math.random() * 100;
            heart.style.left = `${left}%`;
            
            // Random animation delay
            const delay = Math.random() * 3;
            heart.style.animationDelay = `${delay}s`;
            
            // Random size
            const size = 2 + Math.random() * 3.5;
            heart.style.fontSize = `${size}rem`;
            
            // Random color
            const colors = ['#ff3399', '#ff66b2', '#ffb6d9', '#ff0066', '#ff1493', '#ff3388', '#ff69b4'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            heart.style.color = color;
            
            // Random animation duration
            const duration = 15 + Math.random() * 10;
            heart.style.animationDuration = `${duration}s`;
            
            // Random starting point
            const startY = 100 + Math.random() * 50;
            heart.style.top = `${startY}%`;
            
            heartsContainer.appendChild(heart);
            
            // Remove after animation
            setTimeout(() => {
                if (heart.parentNode === heartsContainer) {
                    heart.remove();
                }
            }, (duration + delay) * 1000);
        }, i * 40);
    }
    
    showToast('Hearts raining down for you! 💖', 'success');
}

function createSparkleEffect() {
    const sparklesContainer = document.getElementById('sparkles');
    
    for (let i = 0; i < 70; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            
            // Random position
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            sparkle.style.left = `${left}%`;
            sparkle.style.top = `${top}%`;
            
            // Random size
            const size = 5 + Math.random() * 10;
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;
            
            // Random color
            const colors = ['#ffd700', '#ffff00', '#ffed4e', '#fff9ae', '#ffec8b', '#fffacd'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            sparkle.style.backgroundColor = color;
            
            // Random animation
            const duration = 1.5 + Math.random() * 2.5;
            const delay = Math.random() * 1.5;
            sparkle.style.animation = `sparkleTwinkle ${duration}s ease-in-out ${delay}s infinite`;
            
            sparklesContainer.appendChild(sparkle);
            
            // Remove after animation
            setTimeout(() => {
                if (sparkle.parentNode === sparklesContainer) {
                    sparkle.remove();
                }
            }, (duration + delay) * 2000);
        }, i * 20);
    }
    
    showToast('Adding sparkle to your day! ✨', 'success');
}

function createLoveEffect() {
    createHeartRain();
    createSparkleEffect();
    
    // Special love message
    setTimeout(() => {
        showToast('Sending you all my love and best wishes! 💕', 'success');
    }, 1000);
}

// Music Controls
let isMusicPlaying = true;

function toggleMusic() {
    const music = document.getElementById('birthdayMusic');
    const musicText = document.getElementById('musicText');
    
    if (isMusicPlaying) {
        music.pause();
        musicText.textContent = 'Music Off';
        showToast('Music paused 🎵');
    } else {
        music.play();
        musicText.textContent = 'Music On';
        showToast('Music playing! 🎶');
    }
    
    isMusicPlaying = !isMusicPlaying;
}

function setupMusic() {
    const music = document.getElementById('birthdayMusic');
    const musicText = document.getElementById('musicText');
    
    music.volume = 0.6;
    
    const playPromise = music.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            musicText.textContent = 'Music On';
            isMusicPlaying = true;
        }).catch(error => {
            musicText.textContent = 'Play Music';
            isMusicPlaying = false;
            
            setTimeout(() => {
                showToast('Click the music button to start the celebration! 🎵');
            }, 1500);
        });
    }
}

// Toast Messages with different types
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    
    // Set different styles based on type
    switch(type) {
        case 'success':
            toast.style.background = 'linear-gradient(135deg, rgba(255, 51, 153, 0.95), rgba(255, 102, 178, 0.95))';
            break;
        case 'warning':
            toast.style.background = 'linear-gradient(135deg, #ff9800, #f57c00)';
            break;
        case 'error':
            toast.style.background = 'linear-gradient(135deg, #f44336, #d32f2f)';
            break;
        default:
            toast.style.background = 'linear-gradient(135deg, rgba(255, 51, 153, 0.95), rgba(255, 102, 178, 0.95))';
    }
    
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Celebration Modal
function showCelebrationModal() {
    const modal = document.querySelector('.celebration-modal');
    modal.classList.add('active');
}

function closeCelebrationModal() {
    const modal = document.querySelector('.celebration-modal');
    modal.classList.remove('active');
}

// Share Functionality
function shareBirthdayWish() {
    if (navigator.share) {
        navigator.share({
            title: 'Happy Birthday Katyayeni!',
            text: 'Join me in celebrating Katyayeni\'s special day! 🎂🎉',
            url: window.location.href,
        })
        .then(() => showToast('Thanks for sharing the joy! 🥳', 'success'))
        .catch(error => showToast('Could not share: ' + error, 'error'));
    } else {
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(window.location.href)
            .then(() => showToast('Link copied to clipboard! 📋', 'success'))
            .catch(() => showToast('Could not copy link', 'error'));
    }
}

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    // Setup letter animations
    setupLetterAnimations();
    
    // Start celebration timer
    startCelebrationTimer();
    
    // Setup music
    setupMusic();
    
    // Draw confetti background
    drawConfetti();
    
    // Create initial effects
    setInterval(createHeartEffect, 7000);
    setInterval(createSparkleEffect, 10000);
    
    // Initialize gallery dots click events
    document.querySelectorAll('.gallery-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            if (index !== currentSlide) {
                currentSlide = index;
                updateGalleryDots();
            }
        });
    });
    
    // Setup progress indicator click events
    document.querySelectorAll('.progress-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const pageNum = parseInt(this.dataset.page);
            switch(pageNum) {
                case 1:
                    goBackToStart();
                    break;
                case 2:
                    goToPage2();
                    break;
                case 3:
                    goToPage3();
                    break;
            }
        });
    });
    
    // Show welcome message
    setTimeout(() => {
        showToast('Happy Birthday Katyayeni! 🎂 Welcome to your celebration!', 'success');
    }, 1000);
    
    // Show celebration modal after 3 seconds
    setTimeout(() => {
        showCelebrationModal();
    }, 3000);
    
    // Handle window resize for gallery
    window.addEventListener('resize', function() {
        if (document.getElementById('page2').classList.contains('active')) {
            // Re-center gallery if needed
            const galleryTrack = document.getElementById('galleryTrack');
            galleryTrack.style.justifyContent = 'center';
        }
    });
    
    // Initialize gallery on page 2 if needed
    if (document.getElementById('page2').classList.contains('active')) {
        initializeGallery();
    }
});

// Background confetti
function drawConfetti() {
    const confettiContainer = document.getElementById('confetti');
    
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            const left = Math.random() * 100;
            confetti.style.left = `${left}%`;
            
            confetti.style.animationDelay = `${Math.random() * 6}s`;
            
            const size = 10 + Math.random() * 20;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            
            const colors = ['#ff3399', '#ff66b2', '#ffb6d9', '#ff0066', '#ffd700', '#ff1493', '#4dffea'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.backgroundColor = color;
            
            if (Math.random() > 0.5) {
                confetti.style.borderRadius = '50%';
            } else {
                confetti.style.borderRadius = Math.random() > 0.5 ? '0' : '25%';
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            }
            
            const startY = -50 - Math.random() * 150;
            confetti.style.top = `${startY}px`;
            
            confettiContainer.appendChild(confetti);
        }, i * 80);
    }
}