# Modern Calculator

A fully functional calculator built with HTML, CSS, and JavaScript that performs basic and advanced mathematical operations.

## Features

- ✅ Basic Operations: Addition (+), Subtraction (-), Multiplication (×), Division (÷)
- ✅ Advanced Operations: Modulo (%), Square (x²)
- ✅ AC (All Clear) button to reset calculator
- ✅ Decimal number support
- ✅ Whole number support
- ✅ Error handling (division by zero)
- ✅ Responsive design for all screen sizes

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: 
  - CSS Grid for button layout
  - Flexbox for alignment
  - Bootstrap 5 for responsive utilities
  - Custom styling with gradients and shadows
- **JavaScript (ES6)**:
  - Event listeners for button interactions
  - Multiple functions for modular code
  - Loops for iterating through buttons
  - If/else statements for logic control
  - innerText for DOM manipulation

## How to Use

1. Click number buttons to input numbers
2. Click operator buttons (+, -, ×, ÷, %) to perform operations
3. Click x² to square the current number
4. Click = to calculate the result
5. Click AC to clear and start over
6. Click . to add decimal points

## Deployment

### GitHub
```bash
git init
git add .
git commit -m "Initial commit: Calculator project"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Netlify
1. Go to [Netlify](https://www.netlify.com/)
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub repository
4. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: (leave empty or use root)
5. Click "Deploy site"

## Project Structure

```
calculator_project/
│
├── index.html          # Main HTML structure
├── style.css           # CSS styling with Grid and Bootstrap
├── script.js           # JavaScript logic and functionality
└── README.md           # Project documentation
```

## Code Highlights

- **Clean Code**: Well-commented and organized
- **No External Libraries**: Pure JavaScript logic (Bootstrap only for CSS utilities)
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Modern UI**: Gradient background, smooth animations, and shadows
- **Error Handling**: Prevents division by zero and invalid operations

## Author

Built as part of a web development internship project to demonstrate proficiency in HTML, CSS, and JavaScript fundamentals.

## License

This project is open source and available for educational purposes.
