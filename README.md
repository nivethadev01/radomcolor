# Background Color Changer

A simple, interactive web application that changes the background color of the page with a single click. Built with pure HTML, CSS, and JavaScript - no frameworks required!

## Features

✨ **Random Color Generation** - Click a button to generate and display a random hex color

🎨 **Live Background Change** - The entire page background changes to the new color instantly

📋 **Copy to Clipboard** - Easily copy the hex color code with one click

💅 **Modern Minimal UI** - Clean, stylish interface with smooth animations

📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices

🎓 **Beginner-Friendly Code** - Well-commented code perfect for learning

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

## How to Run Locally

### Method 1: Direct File Opening
1. Download or clone this repository
2. Navigate to the project folder
3. Double-click on `index.html` to open it in your default browser

### Method 2: Using Live Server (Recommended)
1. Download or clone this repository
2. Open the folder in VS Code
3. Install the "Live Server" extension if you haven't already
4. Right-click on `index.html` and select "Open with Live Server"

### Method 3: Using Python's HTTP Server
1. Open a terminal in the project folder
2. Run: `python -m http.server 8000`
3. Open your browser and go to: `http://localhost:8000`

## How to Deploy Using GitHub Pages

### Step 1: Create a GitHub Repository
1. Go to [GitHub](https://github.com) and log in
2. Click the "+" icon in the top-right corner
3. Select "New repository"
4. Name your repository (e.g., `background-color-changer`)
5. Choose "Public" visibility
6. Click "Create repository"

### Step 2: Push Your Code to GitHub
Open a terminal in your project folder and run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" section (in the left sidebar)
4. Under "Source", select "main" branch
5. Select "/ (root)" folder
6. Click "Save"

### Step 4: Access Your Live Site
After a few minutes, your site will be live at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

## Project Structure

```
background-color-changer/
│
├── index.html          # Main HTML file
├── style.css           # Styling and layout
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## How It Works

1. **Random Color Generation**: The `generateRandomColor()` function creates a random 6-digit hexadecimal color code
2. **Background Change**: When the "Change Color" button is clicked, the page background updates with smooth transitions
3. **Clipboard Copy**: The "Copy Color" button uses the Clipboard API to copy the hex code
4. **Visual Feedback**: A temporary message appears to confirm successful copying

## Browser Compatibility

This application works on all modern browsers:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)

## Learning Opportunities

This project is great for learning:
- DOM manipulation with JavaScript
- Event listeners and handling
- CSS Flexbox for centering
- CSS transitions and animations
- Random number generation
- Clipboard API usage
- Responsive web design

## Future Enhancements

Ideas to extend this project:
- Add color history to view previously generated colors
- Include color palette suggestions
- Add RGB and HSL color format options
- Save favorite colors to local storage
- Add keyboard shortcuts (e.g., spacebar to change color)
- Include gradient background option

## License

This project is open source and available for anyone to use, modify, and learn from.

## Author

Created as a beginner-friendly web development project.

---

**Enjoy playing with colors! 🎨**
