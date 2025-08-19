// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación.

//  Aquí deberás desarrollar la lógica para resolver el problema.
let amigos =[];

function agregarAmigo() {
    let inputAmigo = document.getElementById('amigo');
    let nombreAmigo = inputAmigo.value;
    if (nombreAmigo.length === 0) {
        return alert("Por favor, inserte un nombre.")
    } else {
        // validar que sea solo letras
        let regex = /^[a-zA-Z\s]+$/;
       if (!regex.test(nombreAmigo)) {
             inputAmigo.value = '';
            return alert("Por favor, inserte un nombre válido (solo letras y espacios).");
        }
        // Agrega al array
        amigos.push(nombreAmigo);
        // limpia el campo de entrada
        listaAmigos(); // actualiza la lista de amigos
        inputAmigo.value = ''; // limpia el campo de entrada
    }
    
}

function listaAmigos() {
    // obttener el id de lista 
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML='' // borra todos los elementos de la lista que pueda haber

    // iteramos en el arreglo amigos
    for (let i = 0; i < amigos.length; i++){
        let amigo = amigos[i];
        // creamos un elemento de lista
        let li = document.createElement('li');
        li.textContent = amigo; // asignamos asigna el nombre del amigo
        lista.appendChild(li); // agregamos el elemento de lista a la lista
        console.log(`Amigo agregado: ${amigo}`); // imprime en consola el amigo agregado
        
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        return alert("No hay amigos para sortear. Por favor, agrega amigos primero.");
    }
    let sortearAmigo = Math.floor(Math.random() * amigos.length);
    let amigoSercreto = amigos[sortearAmigo];
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; // limpia el resultado anterior
    let li = document.createElement('li');
    li.textContent = `Tu amigo secreto es: ${amigoSercreto}`;
    resultado.appendChild(li); // agrega el nuevo resultado a la lista de resultados

}