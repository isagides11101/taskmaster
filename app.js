//Constantes  
const projectName = "Taskmaster";
const groupName = "Grupo 7";

const readline = require('readline'); //con esta constante funcionara el menu 
const rl = readline.createInterface ({
    input : process.stdin,
    output : process.stdout
});
//Menu Interactivo 
function Taskmaster_MENU() {
    console.log('\n===', projectName, '===' );
    console.log( '    ', groupName );
    console.log('1. Ver tarea');
    console.log('2. Ver estado');
    console.log('3. Salir');
    
        rl.question('Elige una opción: ', (opcion) => {
    switch (opcion) {
      case '1':
        console.log('Funcion en prroceso...');
        Taskmaster_MENU();
        break;
      case '2':
        console.log('funcion en proceso...');
        Taskmaster_MENU();
        break;
      case '3':
        console.log('Saliendo');
        rl.close();
        break;
      default:
        console.log('Opción no válida');
        Taskmaster_MENU();
    }
  });
}

Taskmaster_MENU();





