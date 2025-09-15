// Comprehensive Latin to Cyrillic Mongolian mapping
const cyrillicMappings = {
    // Two-letter combinations (must come first to avoid partial matches)
    'ts': 'ц', 'TS': 'Ц',
    'sh': 'ш', 'SH': 'Ш', 'Sh': 'Ш',
    'ch': 'ч', 'CH': 'Ч', 'Ch': 'Ч',
    'yu': 'ю', 'YU': 'Ю', 'Yu': 'Ю',
    'ya': 'я', 'YA': 'Я', 'Ya': 'Я',
    'yo': 'ё', 'YO': 'Ё', 'Yo': 'Ё',
    'ye': 'е', 'YE': 'Е', 'Ye': 'Е',  // ye for regular е
    'oe': 'ө', 'OE': 'Ө', 'Oe': 'Ө',  // oe for Mongolian ө
    'ee': 'ээ', 'EE': 'ЭЭ', 'Ee': 'Ээ',
    'oo': 'оо', 'OO': 'ОО', 'Oo': 'Оо',
    'kh': 'х', 'KH': 'Х', 'Kh': 'Х',
    'zh': 'ж', 'ZH': 'Ж', 'Zh': 'Ж',
    'ii': 'ий', 'II': 'ИЙ', 'Ii': 'Ий',
    'iy': 'ий', 'IY': 'ИЙ', 'Iy': 'Ий',
    'yi': 'йи', 'YI': 'ЙИ', 'Yi': 'Йи',
    'ai': 'ай', 'AI': 'АЙ', 'Ai': 'Ай',
    'ei': 'эй', 'EI': 'ЭЙ', 'Ei': 'Эй',
    'oi': 'ой', 'OI': 'ОЙ', 'Oi': 'Ой',
    'ui': 'уй', 'UI': 'УЙ', 'Ui': 'Уй',
    
    // Single letter mappings (lowercase and uppercase)
    'a': 'а', 'A': 'А',
    'b': 'б', 'B': 'Б',
    'v': 'в', 'V': 'В',
    'g': 'г', 'G': 'Г',
    'd': 'д', 'D': 'Д',
    'e': 'э', 'E': 'Э',  // e → Mongolian э
    'z': 'з', 'Z': 'З',
    'i': 'и', 'I': 'И',  // vowel i (as in machine)
    'y': 'й', 'Y': 'Й',  // consonantal i/j (as in yes)
    'j': 'ж', 'J': 'Ж',  // j sound (as in measure)
    'k': 'к', 'K': 'К',
    'l': 'л', 'L': 'Л',
    'm': 'м', 'M': 'М',
    'n': 'н', 'N': 'Н',
    'o': 'о', 'O': 'О',
    'p': 'п', 'P': 'П',
    'r': 'р', 'R': 'Р',
    's': 'с', 'S': 'С',
    't': 'т', 'T': 'Т',
    'u': 'у', 'U': 'У',
    'q': 'ү', 'Q': 'Ү',  // q for Mongolian ү (unused letter)
    'f': 'ф', 'F': 'Ф',
    'h': 'х', 'H': 'Х',
    'c': 'ц', 'C': 'Ц',
    'w': 'в', 'W': 'В',
    "'": 'ь'  // soft sign (apostrophe)
};

function convertToCyrillic() {
    const inputElement = document.getElementById('latinInput');
    const outputElement = document.getElementById('cyrillicOutput');
    const inputText = inputElement.value;
    
    let converted = inputText;
    
    // Sort keys by length (longest first) to handle multi-character combinations first
    const allKeys = Object.keys(cyrillicMappings).sort((a, b) => b.length - a.length);
    
    // Replace each mapping
    allKeys.forEach(latin => {
        // Use word boundary or position-aware replacement to avoid conflicts
        const regex = new RegExp(escapeRegExp(latin), 'g');
        converted = converted.replace(regex, cyrillicMappings[latin]);
    });
    
    outputElement.value = converted;
    
    // Auto-resize both text areas
    autoResize(inputElement);
    autoResize(outputElement);
    
    // Update character counts
    updateCharacterCounts();
}

// Helper function to escape special regex characters
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function autoResize(element) {
    element.style.height = 'auto';
    element.style.height = Math.min(element.scrollHeight, 250) + 'px';
}

function updateCharacterCounts() {
    const inputElement = document.getElementById('latinInput');
    const outputElement = document.getElementById('cyrillicOutput');
    const inputCountElement = document.getElementById('inputCount');
    const outputCountElement = document.getElementById('outputCount');
    
    const inputLength = inputElement.value.length;
    const outputLength = outputElement.value.length;
    
    inputCountElement.textContent = `${inputLength} character${inputLength !== 1 ? 's' : ''}`;
    outputCountElement.textContent = `${outputLength} character${outputLength !== 1 ? 's' : ''}`;
}

function copyToClipboard() {
    const outputElement = document.getElementById('cyrillicOutput');
    const copyButton = document.getElementById('copyButton');
    
    // Get selected text or full text if nothing is selected
    const selectedText = outputElement.value.substring(outputElement.selectionStart, outputElement.selectionEnd);
    const textToCopy = selectedText || outputElement.value;
    
    try {
        // Modern clipboard API
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(textToCopy).then(() => {
                showCopyFeedback(copyButton);
            });
        } else {
            // Fallback for older browsers
            const tempTextArea = document.createElement('textarea');
            tempTextArea.value = textToCopy;
            document.body.appendChild(tempTextArea);
            tempTextArea.select();
            document.execCommand('copy');
            document.body.removeChild(tempTextArea);
            showCopyFeedback(copyButton);
        }
    } catch (err) {
        console.error('Copy failed:', err);
    }
}

function showCopyFeedback(copyButton) {
    const originalText = copyButton.innerHTML;
    copyButton.innerHTML = '✓ Copied!';
    copyButton.classList.add('copied');
    
    // Reset button after 2 seconds
    setTimeout(() => {
        copyButton.innerHTML = originalText;
        copyButton.classList.remove('copied');
    }, 2000);
}

// Initialize the converter
document.addEventListener('DOMContentLoaded', function() {
    const inputElement = document.getElementById('latinInput');
    
    // Set focus to input field
    inputElement.focus();
    
    // Add some example text for demonstration
    inputElement.placeholder = "Try typing: sain baina uu, bayartai, mongol uls";
    
    // Initialize character counts
    updateCharacterCounts();
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Ctrl+A to select all text in the input (only for input field)
    if (event.ctrlKey && event.key === 'a' && event.target.id === 'latinInput') {
        event.preventDefault();
        event.target.select();
    }
    
    // Allow normal text selection in output field - no special behavior
});