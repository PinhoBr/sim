const selector = document.querySelector('#emojis')
const Galeria = document.querySelector('#emojiGalery')
const adicionarBtn = document.querySelector('#adicionar')

let contador = 1;
function addemoji(){
    const texto = inptarefa.value

     const horario = new Date().toLocaleTimeString()
    const definir = document.createElement('li')
    
    definir.textContent =  selector;
    histarefa.appendChild(tarefaNova)
    
    contadorTarefas.textContent = contador;
    contador++;
}

adicionarBtn.addEventListener('click', addemoji)


const btnTema = document.querySelector('#btnTema');

btnTema.addEventListener('click', function () {
  document.body.classList.toggle('tema-escuro');
});
