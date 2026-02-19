// DOM Elements
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const clearChatBtn = document.getElementById('clearChatBtn');
const darkModeToggle = document.getElementById('darkModeToggle');
const typingIndicator = document.getElementById('typingIndicator');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadChatHistory();
    loadDarkMode();
    messageInput.focus();
});

// Event Listeners
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});
clearChatBtn.addEventListener('click', clearChat);
darkModeToggle.addEventListener('click', toggleDarkMode);

// Send Message
function sendMessage() {
    const message = messageInput.value.trim();
    
    // Prevent empty messages
    if (message === '') return;
    
    // Display user message
    addMessage(message, 'user');
    
    // Clear input
    messageInput.value = '';
    messageInput.focus();
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate bot response after delay
    setTimeout(() => {
        hideTypingIndicator();
        const botReply = getBotReply(message);
        addMessage(botReply, 'bot');
    }, 1500);
}

// Add Message to Chat
function addMessage(text, sender) {
    // Remove welcome message if exists
    const welcomeMsg = chatMessages.querySelector('.welcome-message');
    if (welcomeMsg) {
        welcomeMsg.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const time = getCurrentTime();
    
    messageDiv.innerHTML = `
        <div class="message-bubble">
            <div class="message-text">${text}</div>
            <div class="message-time">${time}</div>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    
    // Auto-scroll to bottom
    scrollToBottom();
    
    // Save to localStorage
    saveChatHistory();
}

// Get Bot Reply (Simple Logic)
function getBotReply(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Basic bot responses
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return 'Hi there! 👋 How can I help you today?';
    }
    
    if (message.includes('how are you')) {
        return "I'm just code, but I'm doing great! 😊 How about you?";
    }
    
    if (message.includes('your name') || message.includes('who are you')) {
        return "I'm Chat Bot, your friendly AI assistant! 🤖";
    }
    
    if (message.includes('bye') || message.includes('goodbye')) {
        return 'Goodbye! Have a great day! 👋';
    }
    
    if (message.includes('thank')) {
        return "You're welcome! Happy to help! 😊";
    }
    
    if (message.includes('help')) {
        return "I'm here to chat with you! Try asking me about myself or just say hello! 💬";
    }
    
    if (message.includes('time')) {
        return `The current time is ${getCurrentTime()} ⏰`;
    }
    
    if (message.includes('date')) {
        const date = new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        return `Today is ${date} 📅`;
    }
    
    // Default responses
    const defaultReplies = [
        "That's interesting! Tell me more. 🤔",
        "I see! What else would you like to talk about? 💭",
        "Hmm, I'm not sure about that. Can you rephrase? 🤷",
        "That's a good point! What do you think? 💡",
        "Interesting! I'd love to hear more about that. 👂"
    ];
    
    return defaultReplies[Math.floor(Math.random() * defaultReplies.length)];
}

// Get Current Time
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// Show/Hide Typing Indicator
function showTypingIndicator() {
    typingIndicator.classList.add('show');
    scrollToBottom();
}

function hideTypingIndicator() {
    typingIndicator.classList.remove('show');
}

// Auto-scroll to Bottom
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Clear Chat
function clearChat() {
    if (confirm('Are you sure you want to clear all messages?')) {
        chatMessages.innerHTML = `
            <div class="welcome-message">
                <p>👋 Welcome to Chat Simulator!</p>
                <p>Start chatting below...</p>
            </div>
        `;
        localStorage.removeItem('chatHistory');
    }
}

// Save Chat History to localStorage
function saveChatHistory() {
    const messages = [];
    const messageElements = chatMessages.querySelectorAll('.message');
    
    messageElements.forEach(msg => {
        const text = msg.querySelector('.message-text').textContent;
        const time = msg.querySelector('.message-time').textContent;
        const sender = msg.classList.contains('user') ? 'user' : 'bot';
        
        messages.push({ text, time, sender });
    });
    
    localStorage.setItem('chatHistory', JSON.stringify(messages));
}

// Load Chat History from localStorage
function loadChatHistory() {
    const history = localStorage.getItem('chatHistory');
    
    if (history) {
        const messages = JSON.parse(history);
        
        if (messages.length > 0) {
            // Remove welcome message
            const welcomeMsg = chatMessages.querySelector('.welcome-message');
            if (welcomeMsg) {
                welcomeMsg.remove();
            }
            
            // Add saved messages
            messages.forEach(msg => {
                const messageDiv = document.createElement('div');
                messageDiv.className = `message ${msg.sender}`;
                
                messageDiv.innerHTML = `
                    <div class="message-bubble">
                        <div class="message-text">${msg.text}</div>
                        <div class="message-time">${msg.time}</div>
                    </div>
                `;
                
                chatMessages.appendChild(messageDiv);
            });
            
            scrollToBottom();
        }
    }
}

// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    darkModeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('darkMode', isDark);
}

function loadDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
    }
}
