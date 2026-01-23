const boton = document.getElementById('update-btn') as HTMLButtonElement;
const h1 = document.getElementById('main-title') as HTMLElement;
boton.addEventListener('click', () => { 
    h1.innerText = "This is TypeScript";
});
