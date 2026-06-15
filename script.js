// Application state
let map, markers = {};

const destinationData = {
    dubai: {
        name: "Dubai, UAE",
        packages: [
            { name: "City Explorer", description: "5-day tour of Dubai landmarks", price: "$999", includes: ["Hotel stay", "City tour", "Desert safari"] },
            { name: "Luxury Escape", description: "7-day premium Dubai experience", price: "$1999", includes: ["5-star hotel", "Fine dining", "Helicopter tour"] },
            { name: "Family Fun", description: "4-day family-friendly itinerary", price: "$1299", includes: ["Family hotel", "Theme park tickets", "Desert activities"] }
        ],
        coordinates: [25.276987, 55.296249],
        rating: 4.7
    },
    paris: {
        name: "Paris, France",
        packages: [
            { name: "Romantic Getaway", description: "6-day romantic Paris experience", price: "$1499", includes: ["Boutique hotel", "Eiffel Tower dinner", "Seine cruise"] },
            { name: "Art Lover", description: "5-day museum and gallery tour", price: "$1199", includes: ["Museum passes", "Art district tour", "Workshop"] },
            { name: "Food Tour", description: "4-day culinary journey", price: "$1399", includes: ["Cooking classes", "Market tours", "Michelin star dining"] }
        ],
        coordinates: [48.8566, 2.3522],
        rating: 4.5
    },
    bali: {
        name: "Bali, Indonesia",
        packages: [
            { name: "Beach Paradise", description: "7-day beach resort stay", price: "$899", includes: ["Beach villa", "Spa treatments", "Water activities"] },
            { name: "Cultural Journey", description: "6-day cultural immersion", price: "$1099", includes: ["Temple tours", "Traditional ceremonies", "Local workshops"] },
            { name: "Adventure Seekers", description: "5-day adventure package", price: "$1299", includes: ["Volcano trekking", "Surf lessons", "Jungle exploration"] }
        ],
        coordinates: [-8.4095, 115.1889],
        rating: 4.8
    },
    tokyo: {
        name: "Tokyo, Japan",
        packages: [
            { name: "Tech & Tradition", description: "6-day Tokyo discovery", price: "$1599", includes: ["Modern hotel", "Tech district tour", "Traditional tea ceremony"] },
            { name: "Anime & Gaming", description: "5-day pop culture experience", price: "$1399", includes: ["Akihabara tour", "Gaming cafes", "Anime studios"] },
            { name: "Culinary Tokyo", description: "7-day food adventure", price: "$1799", includes: ["Sushi making class", "Street food tours", "Michelin dining"] }
        ],
        coordinates: [35.6762, 139.6503],
        rating: 4.9
    },
    thailand: {
        name: "Bangkok, Thailand",
        packages: [
            { name: "Temple Explorer", description: "5-day spiritual journey", price: "$899", includes: ["Boutique hotel", "Temple tours", "River cruise"] },
            { name: "Beach & City Combo", description: "7-day Bangkok & Phuket", price: "$1299", includes: ["City hotel", "Beach resort", "Island hopping"] },
            { name: "Street Food Paradise", description: "4-day culinary adventure", price: "$799", includes: ["Food tours", "Cooking classes", "Market visits"] }
        ],
        coordinates: [13.7563, 100.5018],
        rating: 4.6
    },
    singapore: {
        name: "Singapore",
        packages: [
            { name: "Lion City Highlights", description: "4-day Singapore tour", price: "$1199", includes: ["Luxury hotel", "Gardens by the Bay", "Marina Bay Sands"] },
            { name: "Food & Culture", description: "5-day hawker center tour", price: "$999", includes: ["Boutique hotel", "Food tours", "Cultural sites"] },
            { name: "Family Adventure", description: "6-day family package", price: "$1499", includes: ["Family suite", "Universal Studios", "Night Safari"] }
        ],
        coordinates: [1.3521, 103.8198],
        rating: 4.8
    }
};

// Login page animation variables
const countries = [
    { name: 'Paris', x: 52, y: 25 },
    { name: 'Tokyo', x: 85, y: 30 },
    { name: 'New York', x: 15, y: 35 },
    { name: 'Dubai', x: 60, y: 40 },
    { name: 'Sydney', x: 80, y: 70 },
    { name: 'Rio', x: 25, y: 60 },
    { name: 'Bangkok', x: 70, y: 45 },
    { name: 'Barcelona', x: 50, y: 28 },
    { name: 'Singapore', x: 72, y: 50 },
    { name: 'London', x: 48, y: 22 }
];

const svg = document.getElementById('mapSvg');
const plane = document.getElementById('plane');
const worldDots = document.getElementById('worldDots');
let currentIndex = 0;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    setupEventListeners();
});

function initApp() {
    checkLoginStatus();
    initMap();
    initChatbot();
    if (document.getElementById('loginPage').style.display !== 'none') {
        createStars();
        createWorldDots();
        drawMarkers();
        animatePlane();
    }
}

function setupEventListeners() {
    // Login
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('email').addEventListener('input', validateEmail);
    document.getElementById('password').addEventListener('input', validatePassword);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('forgotPassword').addEventListener('click', (e) => {
        e.preventDefault();
        alert('Password reset link will be sent to your email.');
    });
    document.getElementById('signUp').addEventListener('click', (e) => {
        e.preventDefault();
        alert('Redirecting to sign up page...');
    });

    // Menu toggle
    const menuBtn = document.getElementById('menuBtn');
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            document.getElementById('navLinks').classList.toggle('show');
        });
    }

    // Book trip buttons
    document.getElementById('bookTripBtn').addEventListener('click', scrollToBooking);
    document.getElementById('bookTripNav').addEventListener('click', (e) => {
        e.preventDefault();
        scrollToBooking();
    });
    document.getElementById('heroBookBtn').addEventListener('click', scrollToBooking);
    document.getElementById('aboutBookBtn').addEventListener('click', scrollToBooking);

    // Booking form
    document.getElementById('bookingForm').addEventListener('submit', handleBooking);
    document.getElementById('destination').addEventListener('change', function() {
        const place = this.value;
        if (place && destinationData[place]) {
            updateMap(destinationData[place].coordinates, destinationData[place].name);
        }
    });

    // Destination cards
    document.querySelectorAll('.destination-card').forEach(card => {
        card.addEventListener('click', function() {
            showDestinationPopup(this.dataset.place);
        });
    });

    // Popup
    document.getElementById('popupClose').addEventListener('click', closePopup);
    document.getElementById('popupOverlay').addEventListener('click', (e) => {
        if (e.target.id === 'popupOverlay') closePopup();
    });

    // Confirmation modal
    document.getElementById('closeConfirmation').addEventListener('click', closeConfirmation);
    document.getElementById('downloadTicket').addEventListener('click', downloadConfirmation);

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                document.getElementById('navLinks').classList.remove('show');
            }
        });
    });

    // Window resize for login animation
    window.addEventListener('resize', () => {
        if (document.getElementById('loginPage').style.display !== 'none') {
            svg.innerHTML = '<defs><linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#00ccff;stop-opacity:1" /><stop offset="100%" style="stop-color:#00ff88;stop-opacity:1" /></linearGradient></defs>';
            document.querySelectorAll('.country').forEach(el => el.remove());
            drawMarkers();
        }
    });
}

// Login page animation functions
function createStars() {
    const starsContainer = document.getElementById('stars');
    if (!starsContainer) return;
    
    starsContainer.innerHTML = '';
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

function createWorldDots() {
    if (!worldDots) return;
    
    worldDots.innerHTML = '';
    const dotCount = 200;
    for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.style.left = Math.random() * 100 + '%';
        dot.style.top = Math.random() * 100 + '%';
        dot.style.opacity = Math.random() * 0.6 + 0.2;
        worldDots.appendChild(dot);
    }
}

function drawMarkers() {
    if (!svg || !worldDots) return;
    
    countries.forEach(country => {
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        marker.setAttribute('cx', (country.x / 100) * window.innerWidth);
        marker.setAttribute('cy', (country.y / 100) * window.innerHeight);
        marker.setAttribute('r', '10');
        marker.setAttribute('fill', 'rgba(0, 255, 136, 0.3)');
        marker.setAttribute('filter', 'drop-shadow(0 0 8px rgba(0, 255, 136, 0.9))');
        svg.appendChild(marker);

        const label = document.createElement('div');
        label.className = 'country';
        label.textContent = country.name;
        label.style.left = (country.x / 100) * window.innerWidth + 20 + 'px';
        label.style.top = (country.y / 100) * window.innerHeight - 15 + 'px';
        worldDots.appendChild(label);
    });
}

function drawLine(x1, y1, x2, y2) {
    if (!svg) return;
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('class', 'flight-path');
    svg.appendChild(line);

    setTimeout(() => line.remove(), 8500);
}

function createTrail(x, y) {
    if (!worldDots) return;
    
    const trail = document.createElement('div');
    trail.className = 'trail';
    trail.style.left = x - 4 + 'px';
    trail.style.top = y - 4 + 'px';
    worldDots.appendChild(trail);

    setTimeout(() => trail.remove(), 3000);
}

function createRingPulse(x, y) {
    if (!worldDots) return;
    
    const ring = document.createElement('div');
    ring.className = 'glow-ring';
    ring.style.left = x - 20 + 'px';
    ring.style.top = y - 20 + 'px';
    ring.style.width = '40px';
    ring.style.height = '40px';
    worldDots.appendChild(ring);

    setTimeout(() => ring.remove(), 2000);
}

function animatePlane() {
    if (!plane) return;
    
    const from = countries[currentIndex];
    const to = countries[(currentIndex + 1) % countries.length];

    const fromX = (from.x / 100) * window.innerWidth;
    const fromY = (from.y / 100) * window.innerHeight;
    const toX = (to.x / 100) * window.innerWidth;
    const toY = (to.y / 100) * window.innerHeight;

    drawLine(fromX, fromY, toX, toY);
    createRingPulse(fromX, fromY);

    plane.style.left = fromX - 45 + 'px';
    plane.style.top = fromY - 45 + 'px';
    plane.style.transition = 'none';

    setTimeout(() => {
        plane.style.transition = 'all 8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        plane.style.left = toX - 45 + 'px';
        plane.style.top = toY - 45 + 'px';

        const steps = 50;
        for (let i = 0; i <= steps; i++) {
            setTimeout(() => {
                const progress = i / steps;
                const x = fromX + (toX - fromX) * progress;
                const y = fromY + (toY - fromY) * progress;
                createTrail(x, y);
            }, (i / steps) * 8000);
        }
    }, 100);

    currentIndex = (currentIndex + 1) % countries.length;
    setTimeout(animatePlane, 8500);
}

// Login functions
function checkLoginStatus() {
    if (localStorage.getItem('isLoggedIn') === 'true') {
        showMainContent();
    }
}

function handleLogin(e) {
    e.preventDefault();
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'none';
    
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    
    if (isEmailValid && isPasswordValid) {
        successMessage.style.display = 'block';
        setTimeout(() => {
            localStorage.setItem('isLoggedIn', 'true');
            showMainContent();
        }, 1000);
    }
}

function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    showLoginPage();
    document.getElementById('loginForm').reset();
    document.getElementById('emailError').style.display = 'none';
    document.getElementById('passwordError').style.display = 'none';
    document.getElementById('successMessage').style.display = 'none';
}

function showMainContent() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
    window.scrollTo(0, 0);
}

function showLoginPage() {
    document.getElementById('mainContent').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
    
    // Reinitialize login animations
    createStars();
    createWorldDots();
    drawMarkers();
    animatePlane();
}

function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const email = emailInput.value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailPattern.test(email);
    
    emailError.style.display = isValid ? 'none' : 'block';
    emailInput.classList.toggle('input-error', !isValid);
    emailInput.classList.toggle('input-success', isValid);
    
    return isValid;
}

function validatePassword() {
    const passwordInput = document.getElementById('password');
    const passwordError = document.getElementById('passwordError');
    const password = passwordInput.value;
    const isValid = password.length >= 6;
    
    passwordError.style.display = isValid ? 'none' : 'block';
    passwordInput.classList.toggle('input-error', !isValid);
    passwordInput.classList.toggle('input-success', isValid);
    
    return isValid;
}

// Map functions
function initMap() {
    if (!document.getElementById('map')) return;
    
    map = L.map('map').setView([20, 0], 2);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    Object.keys(destinationData).forEach(place => {
        const data = destinationData[place];
        markers[place] = L.marker(data.coordinates)
            .addTo(map)
            .bindPopup(`<b>${data.name}</b><br>Rating: ${data.rating} ⭐`)
            .on('click', () => showDestinationPopup(place));
    });
}

function updateMap(coordinates, title) {
    if (!map) return;
    map.setView(coordinates, 10);
    Object.keys(markers).forEach(place => {
        if (destinationData[place].name === title) {
            markers[place].openPopup();
        }
    });
}

// Popup functions
function showDestinationPopup(place) {
    const data = destinationData[place];
    if (!data) return;

    document.getElementById('popupTitle').textContent = `Travel Packages - ${data.name}`;
    
    let packagesHTML = '<ul class="package-list">';
    data.packages.forEach(pkg => {
        packagesHTML += `
            <li class="package-item">
                <h4>${pkg.name}</h4>
                <p>${pkg.description}</p>
                <div class="package-includes">
                    <strong>Includes:</strong>
                    <ul>
                        ${pkg.includes.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                <div class="package-price">${pkg.price}</div>
            </li>
        `;
    });
    packagesHTML += '</ul>';

    document.getElementById('popupDetails').innerHTML = packagesHTML;
    document.getElementById('popupOverlay').style.display = 'flex';
    updateMap(data.coordinates, data.name);
}

function closePopup() {
    document.getElementById('popupOverlay').style.display = 'none';
}

// Booking functions
function scrollToBooking() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

function handleBooking(e) {
    e.preventDefault();
    
    const destination = document.getElementById('destination').value;
    const travelers = document.getElementById('travelers').value;
    const packageType = document.getElementById('package').value;
    const dateFrom = document.getElementById('dateFrom').value;
    const dateTo = document.getElementById('dateTo').value;
    const fullName = document.getElementById('fullName').value;
    const contactEmail = document.getElementById('contactEmail').value;
    const contactPhone = document.getElementById('contactPhone').value;
    const specialRequests = document.getElementById('specialRequests').value;

    if (!destination || !travelers || !packageType || !dateFrom || !dateTo || !fullName || !contactEmail || !contactPhone) {
        showAlert('Please fill all required fields', 'error');
        return;
    }

    const bookingData = {
        destination: destinationData[destination].name,
        travelers: travelers,
        package: packageType,
        dateFrom: dateFrom,
        dateTo: dateTo,
        fullName: fullName,
        contactEmail: contactEmail,
        contactPhone: contactPhone,
        specialRequests: specialRequests,
        bookingId: 'TF' + Date.now(),
        timestamp: new Date().toLocaleString()
    };

    saveBooking(bookingData);
    showBookingConfirmation(bookingData);
    document.getElementById('bookingForm').reset();
}

function saveBooking(booking) {
    let bookings = JSON.parse(localStorage.getItem('tripBookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('tripBookings', JSON.stringify(bookings));
}

function showBookingConfirmation(booking) {
    const packagePrices = { basic: 999, standard: 1499, premium: 1999 };
    const totalPrice = packagePrices[booking.package] * parseInt(booking.travelers);
    
    const detailsHTML = `
        <div class="detail-row">
            <span class="detail-label">Booking ID:</span>
            <span class="detail-value">${booking.bookingId}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Name:</span>
            <span class="detail-value">${booking.fullName}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Destination:</span>
            <span class="detail-value">${booking.destination}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Package:</span>
            <span class="detail-value">${booking.package.toUpperCase()}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Travelers:</span>
            <span class="detail-value">${booking.travelers}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Departure:</span>
            <span class="detail-value">${new Date(booking.dateFrom).toLocaleDateString()}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Return:</span>
            <span class="detail-value">${new Date(booking.dateTo).toLocaleDateString()}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${booking.contactEmail}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Phone:</span>
            <span class="detail-value">${booking.contactPhone}</span>
        </div>
        ${booking.specialRequests ? `
        <div class="detail-row">
            <span class="detail-label">Special Requests:</span>
            <span class="detail-value">${booking.specialRequests}</span>
        </div>
        ` : ''}
        <div class="detail-row" style="margin-top: 1rem; padding-top: 1rem; border-top: 2px solid #667eea;">
            <span class="detail-label" style="font-size: 1.2rem; color: #667eea;">Total Amount:</span>
            <span class="detail-value" style="font-size: 1.3rem; font-weight: 700; color: #667eea;">$${totalPrice}</span>
        </div>
    `;
    
    document.getElementById('confirmationDetails').innerHTML = detailsHTML;
    document.getElementById('confirmationModal').style.display = 'flex';
}

function closeConfirmation() {
    document.getElementById('confirmationModal').style.display = 'none';
}

function downloadConfirmation() {
    showAlert('Booking confirmation sent to your email!', 'success');
    closeConfirmation();
}

// Chatbot functions
function initChatbot() {
    const chatbotButton = document.getElementById('chatbotButton');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');

    if (!chatbotButton || !chatbotWindow) return;

    chatbotButton.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
    });

    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });

    chatbotSend.addEventListener('click', sendChatMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });

    // Quick options
    document.querySelectorAll('.quick-option').forEach(option => {
        option.addEventListener('click', function() {
            handleQuickAction(this.dataset.action);
        });
    });
}

function sendChatMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    if (!message) return;

    addChatMessage(message, 'user');
    input.value = '';

    setTimeout(() => {
        const response = generateChatResponse(message);
        addChatMessage(response, 'bot');
    }, 500);
}

function addChatMessage(message, type) {
    const messagesDiv = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;
    messageDiv.textContent = message;
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function generateChatResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('top') || lowerMessage.includes('best') || lowerMessage.includes('rated')) {
        return 'Our top-rated destinations are Tokyo (4.9⭐), Bali & Singapore (4.8⭐). Tokyo offers amazing tech culture, while Bali and Singapore provide beautiful beaches and modern attractions!';
    } else if (lowerMessage.includes('budget') || lowerMessage.includes('cheap') || lowerMessage.includes('affordable')) {
        return 'For budget-friendly trips, I recommend Bangkok ($799-$1299) or Bali ($899-$1299). Both offer great value with amazing experiences!';
    } else if (lowerMessage.includes('adventure') || lowerMessage.includes('exciting')) {
        return 'Looking for adventure? Bali offers volcano trekking and jungle exploration, while Dubai has desert safaris and skydiving!';
    } else if (lowerMessage.includes('family')) {
        return 'For family trips, Singapore and Dubai are perfect! Singapore has Universal Studios and Night Safari, while Dubai offers theme parks and family-friendly resorts.';
    } else if (lowerMessage.includes('romantic') || lowerMessage.includes('honeymoon')) {
        return 'Paris is the most romantic destination with its Eiffel Tower dinner and Seine cruises. Bali is also great for honeymoons with beach villas and spa treatments!';
    } else if (lowerMessage.includes('food') || lowerMessage.includes('cuisine')) {
        return 'Food lovers should visit Tokyo for sushi and ramen, Bangkok for street food, or Paris for fine dining. Each offers unique culinary experiences!';
    } else {
        return 'I can help you find the perfect destination! Ask me about top-rated places, budget options, adventure destinations, or family-friendly locations. You can also click the buttons above for quick recommendations!';
    }
}

function handleQuickAction(action) {
    let response = '';
    
    switch(action) {
        case 'top-rated':
            response = 'Our top-rated destinations are:\n\n🥇 Tokyo, Japan (4.9⭐) - Perfect blend of tradition and technology\n🥈 Bali, Indonesia (4.8⭐) - Paradise beaches and culture\n🥈 Singapore (4.8⭐) - Modern city with amazing attractions\n\nWould you like to know more about any of these?';
            break;
        case 'budget':
            response = 'Budget-friendly destinations:\n\n💰 Bangkok, Thailand - Starting from $799\n💰 Bali, Indonesia - Starting from $899\n💰 Dubai, UAE - Basic package from $999\n\nThese destinations offer great value for money!';
            break;
        case 'adventure':
            response = 'Adventure destinations:\n\n🏔️ Bali - Volcano trekking, surfing, jungle exploration\n🏜️ Dubai - Desert safari, skydiving, dune bashing\n🗼 Tokyo - Urban adventures, tech experiences\n\nWhich type of adventure interests you?';
            break;
        case 'family':
            response = 'Family-friendly destinations:\n\n👨‍👩‍👧‍👦 Singapore - Universal Studios, Night Safari\n👨‍👩‍👧‍👦 Dubai - Theme parks, family resorts\n👨‍👩‍👧‍👦 Thailand - Beach activities, cultural experiences\n\nAll offer safe, fun activities for all ages!';
            break;
    }
    
    addChatMessage(response, 'bot');
}

// Alert function
function showAlert(message, type) {
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) existingAlert.remove();

    const alert = document.createElement('div');
    alert.className = `alert ${type}`;
    alert.textContent = message;
    document.body.appendChild(alert);

    setTimeout(() => alert.remove(), 5000);
}
// Add these functions to your existing script.js file

// Enhanced booking form initialization
function initBookingForm() {
    const travelersInput = document.getElementById('travelers');
    if (travelersInput) {
        createNumberInputControls(travelersInput);
    }
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    const dateFromInput = document.getElementById('dateFrom');
    const dateToInput = document.getElementById('dateTo');
    
    if (dateFromInput) {
        dateFromInput.min = today;
        dateFromInput.value = today;
    }
    
    if (dateToInput) {
        dateToInput.min = today;
        // Set default return date to 7 days from now
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        dateToInput.value = nextWeek.toISOString().split('T')[0];
    }
    
    // Add date validation
    if (dateFromInput && dateToInput) {
        dateFromInput.addEventListener('change', function() {
            dateToInput.min = this.value;
            if (dateToInput.value < this.value) {
                dateToInput.value = this.value;
            }
        });
    }
}

// Create custom number input controls
function createNumberInputControls(inputElement) {
    const container = document.createElement('div');
    container.className = 'number-input-container';
    
    // Wrap the input
    inputElement.parentNode.insertBefore(container, inputElement);
    container.appendChild(inputElement);
    
    // Create controls
    const controls = document.createElement('div');
    controls.className = 'number-controls';
    
    const increaseBtn = document.createElement('button');
    increaseBtn.type = 'button';
    increaseBtn.className = 'number-btn';
    increaseBtn.innerHTML = '+';
    increaseBtn.addEventListener('click', () => {
        const currentValue = parseInt(inputElement.value) || 0;
        if (currentValue < parseInt(inputElement.max || 10)) {
            inputElement.value = currentValue + 1;
            inputElement.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });
    
    const decreaseBtn = document.createElement('button');
    decreaseBtn.type = 'button';
    decreaseBtn.className = 'number-btn';
    decreaseBtn.innerHTML = '−';
    decreaseBtn.addEventListener('click', () => {
        const currentValue = parseInt(inputElement.value) || 0;
        if (currentValue > parseInt(inputElement.min || 1)) {
            inputElement.value = currentValue - 1;
            inputElement.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });
    
    controls.appendChild(increaseBtn);
    controls.appendChild(decreaseBtn);
    container.appendChild(controls);
}

// Enhanced booking validation
function validateBookingForm() {
    const destination = document.getElementById('destination').value;
    const travelers = document.getElementById('travelers').value;
    const packageType = document.getElementById('package').value;
    const dateFrom = document.getElementById('dateFrom').value;
    const dateTo = document.getElementById('dateTo').value;
    const fullName = document.getElementById('fullName').value;
    const contactEmail = document.getElementById('contactEmail').value;
    const contactPhone = document.getElementById('contactPhone').value;

    let isValid = true;
    const errors = [];

    // Destination validation
    if (!destination) {
        isValid = false;
        errors.push('Please select a destination');
        document.getElementById('destination').style.borderColor = 'var(--error)';
    } else {
        document.getElementById('destination').style.borderColor = 'var(--success)';
    }

    // Travelers validation
    if (!travelers || travelers < 1 || travelers > 10) {
        isValid = false;
        errors.push('Please enter a valid number of travelers (1-10)');
        document.getElementById('travelers').style.borderColor = 'var(--error)';
    } else {
        document.getElementById('travelers').style.borderColor = 'var(--success)';
    }

    // Package validation
    if (!packageType) {
        isValid = false;
        errors.push('Please select a package type');
        document.getElementById('package').style.borderColor = 'var(--error)';
    } else {
        document.getElementById('package').style.borderColor = 'var(--success)';
    }

    // Date validation
    if (!dateFrom) {
        isValid = false;
        errors.push('Please select a departure date');
        document.getElementById('dateFrom').style.borderColor = 'var(--error)';
    } else {
        document.getElementById('dateFrom').style.borderColor = 'var(--success)';
    }

    if (!dateTo) {
        isValid = false;
        errors.push('Please select a return date');
        document.getElementById('dateTo').style.borderColor = 'var(--error)';
    } else if (dateTo < dateFrom) {
        isValid = false;
        errors.push('Return date cannot be before departure date');
        document.getElementById('dateTo').style.borderColor = 'var(--error)';
    } else {
        document.getElementById('dateTo').style.borderColor = 'var(--success)';
    }

    // Name validation
    if (!fullName.trim()) {
        isValid = false;
        errors.push('Please enter your full name');
        document.getElementById('fullName').style.borderColor = 'var(--error)';
    } else {
        document.getElementById('fullName').style.borderColor = 'var(--success)';
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!contactEmail || !emailPattern.test(contactEmail)) {
        isValid = false;
        errors.push('Please enter a valid email address');
        document.getElementById('contactEmail').style.borderColor = 'var(--error)';
    } else {
        document.getElementById('contactEmail').style.borderColor = 'var(--success)';
    }

    // Phone validation (basic)
    if (!contactPhone.trim()) {
        isValid = false;
        errors.push('Please enter your phone number');
        document.getElementById('contactPhone').style.borderColor = 'var(--error)';
    } else {
        document.getElementById('contactPhone').style.borderColor = 'var(--success)';
    }

    if (!isValid && errors.length > 0) {
        showAlert(errors[0], 'error');
    }

    return isValid;
}

// Update the existing initApp function to include booking form initialization
function initApp() {
    checkLoginStatus();
    initMap();
    initChatbot();
    initBookingForm(); // Add this line
    
    if (document.getElementById('loginPage').style.display !== 'none') {
        createStars();
        createWorldDots();
        drawMarkers();
        animatePlane();
    }
}

// Update the existing handleBooking function
function handleBooking(e) {
    e.preventDefault();
    
    if (!validateBookingForm()) {
        return;
    }
    
    const destination = document.getElementById('destination').value;
    const travelers = document.getElementById('travelers').value;
    const packageType = document.getElementById('package').value;
    const dateFrom = document.getElementById('dateFrom').value;
    const dateTo = document.getElementById('dateTo').value;
    const fullName = document.getElementById('fullName').value;
    const contactEmail = document.getElementById('contactEmail').value;
    const contactPhone = document.getElementById('contactPhone').value;
    const specialRequests = document.getElementById('specialRequests').value;

    const bookingData = {
        destination: destinationData[destination].name,
        travelers: travelers,
        package: packageType,
        dateFrom: dateFrom,
        dateTo: dateTo,
        fullName: fullName,
        contactEmail: contactEmail,
        contactPhone: contactPhone,
        specialRequests: specialRequests,
        bookingId: 'TF' + Date.now(),
        timestamp: new Date().toLocaleString()
    };

    saveBooking(bookingData);
    showBookingConfirmation(bookingData);
    document.getElementById('bookingForm').reset();
    
    // Reset form to initial state
    initBookingForm();
}