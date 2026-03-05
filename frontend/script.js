const API_URL = "http://localhost:8000";

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    const showRegisterLink = document.getElementById('show-register');
    const showLoginLink = document.getElementById('show-login');
    
    // Toggle Forms
    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
        hideErrors();
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        registerForm.classList.remove('active');
        loginForm.classList.add('active');
        hideErrors();
    });

    // Helper functions
    const hideErrors = () => {
        document.getElementById('login-error').style.display = 'none';
        document.getElementById('register-error').style.display = 'none';
        document.getElementById('register-success').style.display = 'none';
    };

    const showError = (formId, message) => {
        const errDiv = document.getElementById(`${formId}-error`);
        errDiv.textContent = message;
        errDiv.style.display = 'block';
    };

    const showSuccess = (formId, message) => {
        const succDiv = document.getElementById(`${formId}-success`);
        succDiv.textContent = message;
        succDiv.style.display = 'block';
    }

    // Login Submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideErrors();
        
        const emailOrUsername = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const btn = document.getElementById('login-btn');
        const originalText = btn.textContent;
        
        btn.textContent = 'Logging in...';
        btn.disabled = true;

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email_or_username: emailOrUsername,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Login failed');
            }

            // Save token and simulate redirect
            localStorage.setItem('token', data.access_token);
            btn.textContent = 'Success!';
            btn.style.backgroundColor = 'var(--success)';
            
            setTimeout(() => {
                alert("Login successful! In a real app, you would be redirected to the dashboard now.");
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.disabled = false;
            }, 1000);

        } catch (error) {
            showError('login', error.message);
            btn.textContent = originalText;
            btn.disabled = false;
        }
    });

    // Registration Submission
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideErrors();

        const username = document.getElementById('reg-username').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const btn = document.getElementById('register-btn');
        const originalText = btn.textContent;
        
        btn.textContent = 'Signing up...';
        btn.disabled = true;

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    username: username,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                 // Handle validation errors from FastAPI
                 if(Array.isArray(data.detail)) {
                    throw new Error(data.detail[0].msg);
                 }
                throw new Error(data.detail || 'Registration failed');
            }

            showSuccess('register', 'Account created successfully! You can now log in.');
            registerForm.reset();
            
            // Switch to login tab after brief delay
            setTimeout(() => {
                showLoginLink.click();
            }, 2000);

        } catch (error) {
            showError('register', error.message);
        } finally {
            btn.textContent = originalText;
            btn.disabled = false;
        }
    });

    // Check if currently logged in
    const token = localStorage.getItem('token');
    if (token) {
        console.log("User has an active session token.");
        // Normally redirect to dashboard here if token is valid
    }
});
