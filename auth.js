// js/auth.js - Mock Authentication Logic

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const logoutBtn = document.getElementById('logout-btn');
    
    const authScreen = document.getElementById('auth-screen');
    const mainScreen = document.getElementById('main-screen');

    // Check mock session
    if(localStorage.getItem('km_mock_user')) {
        showMainScreen();
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        // Mock Login
        window.UI.showLoading();
        setTimeout(() => {
            localStorage.setItem('km_mock_user', email);
            window.UI.hideLoading();
            showMainScreen();
        }, 800);
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nickname = document.getElementById('signup-nickname').value;
        // Mock Signup
        window.UI.showLoading();
        setTimeout(() => {
            localStorage.setItem('km_mock_user', nickname);
            window.UI.hideLoading();
            showMainScreen();
        }, 1000);
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('km_mock_user');
        authScreen.classList.add('active');
        mainScreen.classList.remove('active');
        
        // Reset inputs
        document.getElementById('login-email').value = '';
        document.getElementById('login-password').value = '';
    });

    function showMainScreen() {
        authScreen.classList.remove('active');
        mainScreen.classList.add('active');
    }
});
