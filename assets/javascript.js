let contador = 0;

const waffles = document.getElementById('Counter')

waffles.addEventListener('click', () => {
   contador = contador +1;
   waffles.innerText = contador ;


});