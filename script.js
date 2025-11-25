// 1. Change <h1> text
const title = document.getElementById('main-title');
title.textContent = "Welcome to the DOM World!";

// 2. Change all <p> text color to blue
const paragraphs = document.getElementsByTagName('p');
for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.color = 'blue';
}

// 3. Change first div with class 'container' background to yellow
const containerDiv = document.querySelector('.container');
containerDiv.style.backgroundColor = 'yellow';
