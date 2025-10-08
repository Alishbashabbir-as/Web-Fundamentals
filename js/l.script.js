const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

// Function to validate email format
function validateEmail(email) {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
}


// Function to validate the login form
function validateLogin() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();

    if (email === '' || password === '') {
        alert('Please fill in all fields');
        return false;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    // Perform additional checks if needed

    // If all validations pass
    return true;
}

// Function to handle login button click
function login() {
    if (validateLogin()) {
        // Perform login action here
        alert('Login successful');
        window.location.href = "home.html";
    }
}



// Function to validate the sign-up form
function validateSignUp() {
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value.trim();

    if (name === '' || email === '' || password === '') {
        alert('Please fill in all fields');
        return false;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    // Perform additional checks if needed

    // If all validations pass
    return true;
}

// Function to handle sign-up button click
function signup() {
    if (validateSignUp()) {
        // Perform signup action here
        alert('Sign up successful');
        window.location.href = "home.html";
    }
}
