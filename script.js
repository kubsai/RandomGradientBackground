// script.js

function getRandomColor() {
  // Generate a random hex color
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function setRandomGradient() {
  // Generate two random colors
  const color1 = getRandomColor();
  const color2 = getRandomColor();

  // Create a linear gradient string
  const gradient = `linear-gradient(to right, ${color1}, ${color2})`;

  // Get all elements with class 'card'
  const cards = document.querySelectorAll('.card');

  // Apply the gradient to all cards
  cards.forEach(card => {
    card.style.background = gradient;
  });
}

// Call the function when the page loads
window.onload = setRandomGradient;
