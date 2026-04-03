/**
 * Set the form control element to valid, clearing ARIA invalid state.
 * @param {object} element - The DOM element
 */
function setValid(element) {
    element.classList.remove('is-invalid');
    element.classList.add('is-valid');
    element.setAttribute('aria-invalid', 'false');
}

/**
 * Set the form control element to invalid with the error message.
 * Exercise 4: aria-invalid="true" announced by screen readers on invalid fields.
 * @param {object} element - The DOM element
 * @param {string} message - Human-readable error description
 */
function setInvalid(element, message) {
    element.classList.remove('is-valid');
    element.classList.add('is-invalid');
    element.setAttribute('aria-invalid', 'true');
    // Write the error into the sibling <small class="invalid-feedback"> element
    var errorEl = document.getElementById(element.getAttribute('aria-describedby').split(' ')[0]);
    if (errorEl) {
        errorEl.textContent = message || 'This field is required.';
    }
}

/**
 * Remove validation information from the element.
 * @param {object} element - The DOM element
 */
function removeValidation(element) {
    element.classList.remove('is-valid');
    element.classList.remove('is-invalid');
    element.removeAttribute('aria-invalid');
    var describedBy = element.getAttribute('aria-describedby');
    if (describedBy) {
        var errorEl = document.getElementById(describedBy.split(' ')[0]);
        if (errorEl) errorEl.textContent = '';
    }
}

/**
 * Validate the login form.
 * Exercise 4: Descriptive error messages so screen reader users know exactly what to fix.
 * @param {object} event - The DOM event
 */
function login(event) {
    event.preventDefault();
    event.stopPropagation();

    var hasError = false;

    var email = document.getElementById('login-email-control');
    if (email.validity.valueMissing) {
        setInvalid(email, 'Email address is required.');
        hasError = true;
    } else if (!email.validity.valid) {
        setInvalid(email, 'Please enter a valid email address.');
        hasError = true;
    } else {
        setValid(email);
    }

    var password = document.getElementById('login-password-control');
    if (password.value.trim().length === 0) {
        setInvalid(password, 'Password is required.');
        hasError = true;
    } else {
        setValid(password);
    }

    var errorBanner = document.getElementById('login-error');
    if (hasError) {
        errorBanner.classList.remove('d-none');
        // Move focus to the error banner so screen readers announce it
        errorBanner.setAttribute('tabindex', '-1');
        errorBanner.focus();
    } else {
        errorBanner.classList.add('d-none');
    }
}

/**
 * Validate the forgot-password flow.
 * @param {object} event - The DOM event
 */
function forgot(event) {
    event.preventDefault();
    event.stopPropagation();

    var hasError = false;

    var email = document.getElementById('login-email-control');
    if (email.validity.valueMissing) {
        setInvalid(email, 'Email address is required.');
        hasError = true;
    } else if (!email.validity.valid) {
        setInvalid(email, 'Please enter a valid email address.');
        hasError = true;
    } else {
        setValid(email);
    }

    var password = document.getElementById('login-password-control');
    removeValidation(password);

    var errorBanner = document.getElementById('login-error');
    if (hasError) {
        errorBanner.classList.remove('d-none');
        errorBanner.setAttribute('tabindex', '-1');
        errorBanner.focus();
    } else {
        errorBanner.classList.add('d-none');
    }
}

/**
 * Validate the registration form.
 * @param {object} event - The DOM event
 */
function register(event) {
    event.preventDefault();
    event.stopPropagation();

    var hasError = false;

    var firstName = document.getElementById('register-first-name-control');
    if (firstName.value.trim().length === 0) {
        setInvalid(firstName, 'First name is required.');
        hasError = true;
    } else {
        setValid(firstName);
    }

    var lastName = document.getElementById('register-last-name-control');
    if (lastName.value.trim().length === 0) {
        setInvalid(lastName, 'Last name is required.');
        hasError = true;
    } else {
        setValid(lastName);
    }

    var email = document.getElementById('register-email-control');
    if (email.validity.valueMissing) {
        setInvalid(email, 'Email address is required.');
        hasError = true;
    } else if (!email.validity.valid) {
        setInvalid(email, 'Please enter a valid email address.');
        hasError = true;
    } else {
        setValid(email);
    }

    var password = document.getElementById('register-password-control');
    var passwordValue = password.value.trim();
    if (passwordValue.length < 8) {
        setInvalid(password, 'Password must be at least 8 characters long.');
        hasError = true;
    } else if (passwordValue.length > 16) {
        setInvalid(password, 'Password must be no more than 16 characters long.');
        hasError = true;
    } else if (passwordValue.match(/[a-zA-Z]+/) === null) {
        setInvalid(password, 'Password must contain at least one letter.');
        hasError = true;
    } else if (passwordValue.match(/[0-9]+/) === null) {
        setInvalid(password, 'Password must contain at least one number.');
        hasError = true;
    } else {
        setValid(password);
    }

    var programme = document.getElementById('register-programme-control');
    if (programme.validity.valueMissing || programme.value === '') {
        setInvalid(programme, 'Please select a programme.');
        hasError = true;
    } else {
        setValid(programme);
    }

    var errorBanner = document.getElementById('register-error');
    if (hasError) {
        errorBanner.classList.remove('d-none');
        errorBanner.setAttribute('tabindex', '-1');
        errorBanner.focus();
    } else {
        errorBanner.classList.add('d-none');
    }
}

document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('login-login-button')
        .addEventListener('click', login, false);

    document.getElementById('login-forgot-button')
        .addEventListener('click', forgot, false);

    document.getElementById('register-register-button')
        .addEventListener('click', register, false);
}, false);
