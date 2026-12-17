const passwordInput = document.getElementById('password-input');
const togglePasswordBtn = document.getElementById('toggle-password');
const strengthText = document.getElementById('strength-text');
const bars = document.querySelectorAll('.bar');
const toggleIcon = togglePasswordBtn.querySelector('i');
const lengthInput = document.getElementById('length-input');
const generateBtn = document.getElementById('generate-btn');

const requirements = {
    length: { regex: /.{12,}/, element: document.getElementById('req-length') },
    lower: { regex: /[a-z]/, element: document.getElementById('req-lower') },
    upper: { regex: /[A-Z]/, element: document.getElementById('req-upper') },
    number: { regex: /[0-9]/, element: document.getElementById('req-number') },
    special: { regex: /[^A-Za-z0-9]/, element: document.getElementById('req-special') }
};

function getSecureRandomInt(max) {
    if (max <= 0) return 0;
    const maxUint32 = 0xffffffff;
    const limit = maxUint32 - (maxUint32 % max);
    const buffer = new Uint32Array(1);
    let value;
    do {
        window.crypto.getRandomValues(buffer);
        value = buffer[0];
    } while (value >= limit);
    return value % max;
}

function generateSecurePassword(length) {
    const uppers = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowers = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const specials = '!@#$%^&*()-_=+[]{}|;:,.<>?';
    const allChars = uppers + lowers + numbers + specials;

    const chars = [
        uppers[getSecureRandomInt(uppers.length)],
        lowers[getSecureRandomInt(lowers.length)],
        numbers[getSecureRandomInt(numbers.length)],
        specials[getSecureRandomInt(specials.length)]
    ];

    while (chars.length < length) {
        chars.push(allChars[getSecureRandomInt(allChars.length)]);
    }

    for (let i = chars.length - 1; i > 0; i--) {
        const j = getSecureRandomInt(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    return chars.join('');
}

togglePasswordBtn.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    if (type === 'text') {
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
});

passwordInput.addEventListener('input', (e) => {
    const password = e.target.value;
    let strength = 0;

    for (const req of Object.values(requirements)) {
        if (req.regex.test(password)) {
            req.element.classList.add('met');
            strength++;
        } else {
            req.element.classList.remove('met');
        }
    }

    if (password.length === 0) {
        strength = 0;
    }

    updateStrengthMeter(strength);
});

function updateStrengthMeter(strength) {
    bars.forEach(bar => {
        bar.className = 'bar';
        bar.style.backgroundColor = 'var(--strength-0)';
    });

    let text = 'Enter or generate a password';
    let color = 'var(--text-muted)';

    if (strength > 0) {
        let numBars = 0;

        if (strength <= 2) {
            text = 'Weak';
            color = 'var(--strength-1)';
            numBars = 1;
        } else if (strength === 3) {
            text = 'Fair';
            color = 'var(--strength-2)';
            numBars = 2;
        } else if (strength === 4) {
            text = 'Good';
            color = 'var(--strength-3)';
            numBars = 3;
        } else {
            text = 'Strong';
            color = 'var(--strength-4)';
            numBars = 4;
        }

        for (let i = 0; i < numBars; i++) {
            bars[i].classList.add('active');
            bars[i].style.backgroundColor = color;
        }
    }

    strengthText.style.color = color;
    strengthText.textContent = text;
}

generateBtn.addEventListener('click', () => {
    let length = parseInt(lengthInput.value, 10);
    if (Number.isNaN(length) || length < 12) length = 12;
    if (length > 64) length = 64;
    lengthInput.value = length;

    passwordInput.value = generateSecurePassword(length);
    passwordInput.setAttribute('type', 'text');
    toggleIcon.classList.remove('fa-eye');
    toggleIcon.classList.add('fa-eye-slash');

    passwordInput.dispatchEvent(new Event('input'));
});

lengthInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        generateBtn.click();
    }
});
