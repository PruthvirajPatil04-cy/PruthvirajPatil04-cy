# Secure Password Generator

A client-side web utility for generating cryptographically secure random passwords and evaluating password strength in real time.

## Features
- **CSPRNG Generation**: Uses the browser's `window.crypto.getRandomValues()` with rejection sampling to eliminate modulo bias (no `Math.random()` or predictable keyword/DOB derivation).
- **Configurable Length**: Supports 12 to 64 characters (default: 16).
- **Guaranteed Character Diversity**: Ensures at least one uppercase letter, lowercase letter, digit, and special character, shuffled via a cryptographically random Fisher–Yates shuffle.
- **Real-Time Strength Meter**: Checks length and character classes locally in the browser with zero network requests.

## Usage
Open `index.html` in any modern web browser, choose a password length, and click **Generate**.
