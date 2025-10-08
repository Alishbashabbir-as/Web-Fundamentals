document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting by default

    // Fetch input values
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();

    // Error flag to check form validity
    var isError = false;

    // Clear previous error messages
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('messageError').textContent = '';

    // Validate name
    if (name === '') {
        document.getElementById('nameError').textContent = 'Please enter your name.';
        isError = true;
    }

    // Validate email
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '' || !emailPattern.test(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address.';
        isError = true;
    }

    // Validate message
    if (message === '') {
        document.getElementById('messageError').textContent = 'Please enter your message.';
        isError = true;
    }

    // If there are no errors, reload the page
    if (!isError) {
        // Here, you can add code to submit the form or perform other actions
        // For example: document.getElementById('contactForm').submit();
        alert('Form submitted successfully!');
        window.location.reload(); // Reload the page
    }
});
