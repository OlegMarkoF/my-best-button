
const animateButton = function(e) {

  e.preventDefault;
  
  e.target.classList.remove('animate');
  
  e.target.classList.add('animate');

  setTimeout(function(){
    e.target.classList.remove('animate');
  }, 500);
};

const button = document.querySelector(".button");
console.log(button)

button.addEventListener('click', animateButton, false);
