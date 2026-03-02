/**
 * KALKULATOR ENKRIPSI-DEKRIPSI KRIPTOGRAFI KLASIK
 * Implementasi 5 Algoritma Cipher: Vigenere, Affine, Playfair, Hill, Enigma
 * Semester Genap 2025/2026
 */

// ============================================
// STATE MANAGEMENT
// ============================================
let currentCipher = 'vigenere';

// Profile data with default values
let profileData = {
    name: 'Nama Lengkap',
    nim: '12345678',
    prodi: 'Teknik Informatika',
    univ: 'Universitas Example',
    email: 'email@example.com',
    github: '',
    linkedin: '',
    instagram: ''
};

// Load profile from localStorage if exists
function loadProfile() {
    const saved = localStorage.getItem('cryptoProfile');
    if (saved) {
        profileData = JSON.parse(saved);
        updateProfileDisplay();
    }
}

// Save profile to localStorage
function saveProfile() {
    localStorage.setItem('cryptoProfile', JSON.stringify(profileData));
}

// Update profile display in modal
function updateProfileDisplay() {
    document.getElementById('profile-name').textContent = profileData.name;
    document.getElementById('profile-nim').textContent = profileData.nim;
    document.getElementById('profile-prodi').textContent = profileData.prodi;
    document.getElementById('profile-univ').textContent = profileData.univ;
    document.getElementById('profile-email').textContent = profileData.email;
    
    // Update social links
    const githubLink = document.getElementById('github-link');
    const linkedinLink = document.getElementById('linkedin-link');
    const instagramLink = document.getElementById('instagram-link');
    
    if (profileData.github) {
        githubLink.href = profileData.github;
        githubLink.style.display = 'flex';
    } else {
        githubLink.style.display = 'none';
    }
    
    if (profileData.linkedin) {
        linkedinLink.href = profileData.linkedin;
        linkedinLink.style.display = 'flex';
    } else {
        linkedinLink.style.display = 'none';
    }
    
    if (profileData.instagram) {
        instagramLink.href = profileData.instagram;
        instagramLink.style.display = 'flex';
    } else {
        instagramLink.style.display = 'none';
    }
}

// ============================================
// CIPHER PARAMETER TEMPLATES
// ============================================
const cipherParams = {
    vigenere: `
        <div class="input-group">
            <label for="vigenere-key">Kunci (Key)</label>
            <input type="text" id="vigenere-key" placeholder="Contoh: SECRET" value="SECRET">
            <p class="info-text">Gunakan huruf A-Z (26 huruf alfabet)</p>
        </div>
    `,
    affine: `
        <div class="params-grid">
            <div class="input-group">
                <label for="affine-a">Kunci A (harus koprima dengan 26)</label>
                <input type="number" id="affine-a" placeholder="Contoh: 5" value="5">
            </div>
            <div class="input-group">
                <label for="affine-b">Kunci B</label>
                <input type="number" id="affine-b" placeholder="Contoh: 8" value="8">
            </div>
        </div>
        <p class="info-text">A harus koprima dengan 26 (contoh: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25)</p>
    `,
    playfair: `
        <div class="input-group">
            <label for="playfair-key">Kunci (Key)</label>
            <input type="text" id="playfair-key" placeholder="Contoh: MONARCHY" value="MONARCHY">
            <p class="info-text">Gunakan huruf A-Z (26 huruf alfabet, J digabung dengan I)</p>
        </div>
    `,
    hill: `
        <div class="input-group">
            <label for="hill-key">Matriks Kunci (2x2, pisahkan dengan koma)</label>
            <input type="text" id="hill-key" placeholder="Contoh: 6,24,1,13" value="6,24,1,13">
            <p class="info-text">Format: a,b,c,d untuk matriks [[a,b],[c,d]] (determinan harus koprima dengan 26)</p>
        </div>
    `,
    enigma: `
        <div class="params-grid">
            <div class="input-group">
                <label for="enigma-rotor1">Posisi Rotor 1 (0-25)</label>
                <input type="number" id="enigma-rotor1" min="0" max="25" placeholder="Contoh: 0" value="0">
            </div>
            <div class="input-group">
                <label for="enigma-rotor2">Posisi Rotor 2 (0-25)</label>
                <input type="number" id="enigma-rotor2" min="0" max="25" placeholder="Contoh: 0" value="0">
            </div>
            <div class="input-group">
                <label for="enigma-rotor3">Posisi Rotor 3 (0-25)</label>
                <input type="number" id="enigma-rotor3" min="0" max="25" placeholder="Contoh: 0" value="0">
            </div>
        </div>
        <p class="info-text">Enigma cipher sederhana dengan 3 rotor</p>
    `
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    loadProfile();
    updateCipherParams();
    setupEventListeners();
    setupProfileListeners();
});

function setupEventListeners() {
    // Cipher selection buttons
    document.querySelectorAll('.cipher-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.cipher-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCipher = e.target.dataset.cipher;
            updateCipherParams();
            hideResult();
            hideError();
        });
    });

    // Encrypt/Decrypt buttons
    document.getElementById('encrypt-btn').addEventListener('click', () => processText('encrypt'));
    document.getElementById('decrypt-btn').addEventListener('click', () => processText('decrypt'));
}

function setupProfileListeners() {
    // Profile button
    document.getElementById('profile-btn').addEventListener('click', () => {
        document.getElementById('profile-modal').classList.add('show');
    });
    
    // Close profile modal
    document.getElementById('modal-close').addEventListener('click', () => {
        document.getElementById('profile-modal').classList.remove('show');
    });
    
    // Close modal when clicking outside
    document.getElementById('profile-modal').addEventListener('click', (e) => {
        if (e.target.id === 'profile-modal') {
            document.getElementById('profile-modal').classList.remove('show');
        }
    });
    
    // Edit profile button
    document.getElementById('edit-profile-btn').addEventListener('click', () => {
        document.getElementById('profile-modal').classList.remove('show');
        openEditModal();
    });
    
    // Close edit modal
    document.getElementById('edit-modal-close').addEventListener('click', () => {
        document.getElementById('edit-modal').classList.remove('show');
    });
    
    // Cancel edit
    document.getElementById('cancel-edit-btn').addEventListener('click', () => {
        document.getElementById('edit-modal').classList.remove('show');
    });
    
    // Close edit modal when clicking outside
    document.getElementById('edit-modal').addEventListener('click', (e) => {
        if (e.target.id === 'edit-modal') {
            document.getElementById('edit-modal').classList.remove('show');
        }
    });
    
    // Submit edit form
    document.getElementById('edit-profile-form').addEventListener('submit', (e) => {
        e.preventDefault();
        saveProfileEdit();
    });
}

function openEditModal() {
    // Populate form with current data
    document.getElementById('edit-name').value = profileData.name;
    document.getElementById('edit-nim').value = profileData.nim;
    document.getElementById('edit-prodi').value = profileData.prodi;
    document.getElementById('edit-univ').value = profileData.univ;
    document.getElementById('edit-email').value = profileData.email;
    document.getElementById('edit-github').value = profileData.github || '';
    document.getElementById('edit-linkedin').value = profileData.linkedin || '';
    document.getElementById('edit-instagram').value = profileData.instagram || '';
    
    document.getElementById('edit-modal').classList.add('show');
}

function saveProfileEdit() {
    // Get form values
    profileData.name = document.getElementById('edit-name').value;
    profileData.nim = document.getElementById('edit-nim').value;
    profileData.prodi = document.getElementById('edit-prodi').value;
    profileData.univ = document.getElementById('edit-univ').value;
    profileData.email = document.getElementById('edit-email').value;
    profileData.github = document.getElementById('edit-github').value;
    profileData.linkedin = document.getElementById('edit-linkedin').value;
    profileData.instagram = document.getElementById('edit-instagram').value;
    
    // Save to localStorage
    saveProfile();
    
    // Update display
    updateProfileDisplay();
    
    // Close modal
    document.getElementById('edit-modal').classList.remove('show');
    
    // Show success message (optional)
    alert('✅ Profil berhasil disimpan!');
}

function updateCipherParams() {
    document.getElementById('cipher-params').innerHTML = cipherParams[currentCipher];
}

function processText(mode) {
    hideError();
    const inputText = document.getElementById('input-text').value;
    
    if (!inputText.trim()) {
        showError('Masukkan teks terlebih dahulu!');
        return;
    }

    try {
        let result;
        switch(currentCipher) {
            case 'vigenere':
                result = mode === 'encrypt' ? vigenereEncrypt() : vigenereDecrypt();
                break;
            case 'affine':
                result = mode === 'encrypt' ? affineEncrypt() : affineDecrypt();
                break;
            case 'playfair':
                result = mode === 'encrypt' ? playfairEncrypt() : playfairDecrypt();
                break;
            case 'hill':
                result = mode === 'encrypt' ? hillEncrypt() : hillDecrypt();
                break;
            case 'enigma':
                result = enigmaProcess();
                break;
        }
        showResult(result);
    } catch (error) {
        showError(error.message);
    }
}

// ============================================
// VIGENERE CIPHER (26 Huruf Alfabet)
// ============================================
function vigenereEncrypt() {
    const text = document.getElementById('input-text').value.toUpperCase().replace(/[^A-Z]/g, '');
    const key = document.getElementById('vigenere-key').value.toUpperCase().replace(/[^A-Z]/g, '');
    
    if (!key) throw new Error('Kunci tidak boleh kosong!');
    
    let result = '';
    for (let i = 0; i < text.length; i++) {
        const textChar = text.charCodeAt(i) - 65;
        const keyChar = key.charCodeAt(i % key.length) - 65;
        result += String.fromCharCode(((textChar + keyChar) % 26) + 65);
    }
    return result;
}

function vigenereDecrypt() {
    const text = document.getElementById('input-text').value.toUpperCase().replace(/[^A-Z]/g, '');
    const key = document.getElementById('vigenere-key').value.toUpperCase().replace(/[^A-Z]/g, '');
    
    if (!key) throw new Error('Kunci tidak boleh kosong!');
    
    let result = '';
    for (let i = 0; i < text.length; i++) {
        const textChar = text.charCodeAt(i) - 65;
        const keyChar = key.charCodeAt(i % key.length) - 65;
        result += String.fromCharCode(((textChar - keyChar + 26) % 26) + 65);
    }
    return result;
}

// ============================================
// AFFINE CIPHER
// ============================================
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function modInverse(a, m) {
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) return x;
    }
    throw new Error('Inverse modular tidak ditemukan!');
}

function affineEncrypt() {
    const text = document.getElementById('input-text').value.toUpperCase().replace(/[^A-Z]/g, '');
    const a = parseInt(document.getElementById('affine-a').value);
    const b = parseInt(document.getElementById('affine-b').value);
    
    if (gcd(a, 26) !== 1) {
        throw new Error('Kunci A harus koprima dengan 26!');
    }
    
    let result = '';
    for (let i = 0; i < text.length; i++) {
        const x = text.charCodeAt(i) - 65;
        result += String.fromCharCode(((a * x + b) % 26) + 65);
    }
    return result;
}

function affineDecrypt() {
    const text = document.getElementById('input-text').value.toUpperCase().replace(/[^A-Z]/g, '');
    const a = parseInt(document.getElementById('affine-a').value);
    const b = parseInt(document.getElementById('affine-b').value);
    
    if (gcd(a, 26) !== 1) {
        throw new Error('Kunci A harus koprima dengan 26!');
    }
    
    const aInv = modInverse(a, 26);
    let result = '';
    for (let i = 0; i < text.length; i++) {
        const y = text.charCodeAt(i) - 65;
        result += String.fromCharCode(((aInv * (y - b + 26)) % 26) + 65);
    }
    return result;
}

// ============================================
// PLAYFAIR CIPHER (26 Huruf Alfabet)
// ============================================
function createPlayfairMatrix(key) {
    key = key.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    let matrix = [];
    let used = new Set();
    
    // Add key letters
    for (let char of key) {
        if (!used.has(char)) {
            matrix.push(char);
            used.add(char);
        }
    }
    
    // Add remaining letters (excluding J)
    for (let i = 65; i <= 90; i++) {
        let char = String.fromCharCode(i);
        if (char === 'J') continue;
        if (!used.has(char)) {
            matrix.push(char);
            used.add(char);
        }
    }
    
    // Create 5x5 matrix
    let result = [];
    for (let i = 0; i < 5; i++) {
        result.push(matrix.slice(i * 5, (i + 1) * 5));
    }
    return result;
}

function findPosition(matrix, char) {
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            if (matrix[i][j] === char) return [i, j];
        }
    }
    return [-1, -1];
}

function playfairEncrypt() {
    let text = document.getElementById('input-text').value.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    const key = document.getElementById('playfair-key').value;
    
    if (!key) throw new Error('Kunci tidak boleh kosong!');
    
    const matrix = createPlayfairMatrix(key);
    
    // Prepare text (add X between double letters and at end if odd length)
    let prepared = '';
    for (let i = 0; i < text.length; i++) {
        prepared += text[i];
        if (i < text.length - 1 && text[i] === text[i + 1]) {
            prepared += 'X';
        }
    }
    if (prepared.length % 2 !== 0) prepared += 'X';
    
    let result = '';
    for (let i = 0; i < prepared.length; i += 2) {
        const [row1, col1] = findPosition(matrix, prepared[i]);
        const [row2, col2] = findPosition(matrix, prepared[i + 1]);
        
        if (row1 === row2) {
            // Same row
            result += matrix[row1][(col1 + 1) % 5];
            result += matrix[row2][(col2 + 1) % 5];
        } else if (col1 === col2) {
            // Same column
            result += matrix[(row1 + 1) % 5][col1];
            result += matrix[(row2 + 1) % 5][col2];
        } else {
            // Rectangle
            result += matrix[row1][col2];
            result += matrix[row2][col1];
        }
    }
    return result;
}

function playfairDecrypt() {
    const text = document.getElementById('input-text').value.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    const key = document.getElementById('playfair-key').value;
    
    if (!key) throw new Error('Kunci tidak boleh kosong!');
    if (text.length % 2 !== 0) throw new Error('Panjang teks harus genap untuk dekripsi Playfair!');
    
    const matrix = createPlayfairMatrix(key);
    
    let result = '';
    for (let i = 0; i < text.length; i += 2) {
        const [row1, col1] = findPosition(matrix, text[i]);
        const [row2, col2] = findPosition(matrix, text[i + 1]);
        
        if (row1 === row2) {
            // Same row
            result += matrix[row1][(col1 - 1 + 5) % 5];
            result += matrix[row2][(col2 - 1 + 5) % 5];
        } else if (col1 === col2) {
            // Same column
            result += matrix[(row1 - 1 + 5) % 5][col1];
            result += matrix[(row2 - 1 + 5) % 5][col2];
        } else {
            // Rectangle
            result += matrix[row1][col2];
            result += matrix[row2][col1];
        }
    }
    return result;
}

// ============================================
// HILL CIPHER
// ============================================
function hillEncrypt() {
    const text = document.getElementById('input-text').value.toUpperCase().replace(/[^A-Z]/g, '');
    const keyInput = document.getElementById('hill-key').value;
    const keyArr = keyInput.split(',').map(x => parseInt(x.trim()));
    
    if (keyArr.length !== 4) throw new Error('Matriks kunci harus 2x2 (4 angka)!');
    
    const key = [[keyArr[0], keyArr[1]], [keyArr[2], keyArr[3]]];
    let det = (key[0][0] * key[1][1] - key[0][1] * key[1][0]) % 26;
    
    if (det < 0) det += 26;
    if (gcd(det, 26) !== 1) throw new Error('Determinan matriks harus koprima dengan 26!');
    
    // Pad text if odd length
    let paddedText = text;
    if (text.length % 2 !== 0) paddedText += 'X';
    
    let result = '';
    for (let i = 0; i < paddedText.length; i += 2) {
        const x1 = paddedText.charCodeAt(i) - 65;
        const x2 = paddedText.charCodeAt(i + 1) - 65;
        
        const y1 = (key[0][0] * x1 + key[0][1] * x2) % 26;
        const y2 = (key[1][0] * x1 + key[1][1] * x2) % 26;
        
        result += String.fromCharCode(y1 + 65);
        result += String.fromCharCode(y2 + 65);
    }
    return result;
}

function hillDecrypt() {
    const text = document.getElementById('input-text').value.toUpperCase().replace(/[^A-Z]/g, '');
    const keyInput = document.getElementById('hill-key').value;
    const keyArr = keyInput.split(',').map(x => parseInt(x.trim()));
    
    if (keyArr.length !== 4) throw new Error('Matriks kunci harus 2x2 (4 angka)!');
    if (text.length % 2 !== 0) throw new Error('Panjang teks harus genap untuk dekripsi Hill!');
    
    const key = [[keyArr[0], keyArr[1]], [keyArr[2], keyArr[3]]];
    let det = (key[0][0] * key[1][1] - key[0][1] * key[1][0]) % 26;
    if (det < 0) det += 26;
    
    if (gcd(det, 26) !== 1) throw new Error('Determinan matriks harus koprima dengan 26!');
    
    const detInv = modInverse(det, 26);
    
    // Calculate inverse matrix
    const invKey = [
        [(key[1][1] * detInv) % 26, (-key[0][1] * detInv) % 26],
        [(-key[1][0] * detInv) % 26, (key[0][0] * detInv) % 26]
    ];
    
    // Ensure positive values
    invKey[0][0] = (invKey[0][0] + 26) % 26;
    invKey[0][1] = (invKey[0][1] + 26) % 26;
    invKey[1][0] = (invKey[1][0] + 26) % 26;
    invKey[1][1] = (invKey[1][1] + 26) % 26;
    
    let result = '';
    for (let i = 0; i < text.length; i += 2) {
        const y1 = text.charCodeAt(i) - 65;
        const y2 = text.charCodeAt(i + 1) - 65;
        
        const x1 = (invKey[0][0] * y1 + invKey[0][1] * y2) % 26;
        const x2 = (invKey[1][0] * y1 + invKey[1][1] * y2) % 26;
        
        result += String.fromCharCode(x1 + 65);
        result += String.fromCharCode(x2 + 65);
    }
    return result;
}

// ============================================
// ENIGMA CIPHER (Simplified Version)
// ============================================
function enigmaProcess() {
    const text = document.getElementById('input-text').value.toUpperCase().replace(/[^A-Z]/g, '');
    let rotor1 = parseInt(document.getElementById('enigma-rotor1').value);
    let rotor2 = parseInt(document.getElementById('enigma-rotor2').value);
    let rotor3 = parseInt(document.getElementById('enigma-rotor3').value);
    
    // Simplified Enigma with basic rotor substitution
    let result = '';
    
    for (let i = 0; i < text.length; i++) {
        const charIndex = text.charCodeAt(i) - 65;
        
        // Apply rotors
        let encrypted = (charIndex + rotor1) % 26;
        encrypted = (encrypted + rotor2) % 26;
        encrypted = (encrypted + rotor3) % 26;
        
        result += String.fromCharCode(encrypted + 65);
        
        // Rotate rotors
        rotor1 = (rotor1 + 1) % 26;
        if (rotor1 === 0) {
            rotor2 = (rotor2 + 1) % 26;
            if (rotor2 === 0) {
                rotor3 = (rotor3 + 1) % 26;
            }
        }
    }
    return result;
}

// ============================================
// UI HELPER FUNCTIONS
// ============================================
function showResult(text) {
    const resultSection = document.getElementById('result-section');
    const resultText = document.getElementById('result-text');
    resultText.textContent = text;
    resultSection.classList.add('show');
}

function hideResult() {
    document.getElementById('result-section').classList.remove('show');
}

function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = '⚠️ ' + message;
    errorDiv.classList.add('show');
}

function hideError() {
    document.getElementById('error-message').classList.remove('show');
}
