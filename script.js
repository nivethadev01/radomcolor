// Get references to HTML elements
const changeColorBtn = document.getElementById('changeColorBtn');
const copyColorBtn = document.getElementById('copyColorBtn');
const colorCode = document.getElementById('colorCode');
const copyMessage = document.getElementById('copyMessage');

/**
 * Function to generate a random hex color code
 * Returns a string in format: #RRGGBB
 */
function generateRandomColor() {
    // Define all possible characters in a hex color code
    const hexCharacters = '0123456789ABCDEF';
    
    // Start with # symbol
    let color = '#';
    
    // Loop 6 times to create 6 random hex digits
    for (let i = 0; i < 6; i++) {
        // Pick a random character from hexCharacters
        color += hexCharacters[Math.floor(Math.random() * 16)];
    }
    
    return color;
}

/**
 * Function to change the background color
 * Generates a new color and updates the page
 */
function changeBackgroundColor() {
    // Generate a new random color
    const newColor = generateRandomColor();
    
    // Change the body background color
    document.body.style.backgroundColor = newColor;
    
    // Update the displayed color code
    colorCode.textContent = newColor;
}

/**
 * Function to copy color code to clipboard
 * Shows a success message after copying
 */
function copyColorToClipboard() {
    // Get the current color code text
    const colorText = colorCode.textContent;
    
    // Use the Clipboard API to copy text
    navigator.clipboard.writeText(colorText).then(() => {
        // Show success message
        copyMessage.classList.add('show');
        
        // Hide message after 2 seconds
        setTimeout(() => {
            copyMessage.classList.remove('show');
        }, 2000);
    }).catch(err => {
        // If copying fails, show an alert
        alert('Failed to copy color code: ' + err);
    });
}

// Event listener: When "Change Color" button is clicked
changeColorBtn.addEventListener('click', changeBackgroundColor);

// Event listener: When "Copy Color" button is clicked
copyColorBtn.addEventListener('click', copyColorToClipboard);

// Optional: Change color when page first loads
// Uncomment the line below if you want a random color on page load
// changeBackgroundColor();
