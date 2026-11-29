// Registro de Edades: Cree un programa que pregunte al usuario cuántas personas va a registrar.
//  Utilice una función recursiva para pedir la edad de cada persona y guardarla en un arreglo.
//   Al final, muestre todas las edades con su número de persona 
// (Persona 1: 20 años, etc.) y calcule el promedio de edad.


const readline = require('readline');
const rl = readline.createInterface( { 
    input: process.stdin,
    output: process.stdout 

});


let edades =[]

function pedrirEdades(cantidad,indice,callback){
    if(indice==cantidad){
        return callback();
    }

    rl.question(`Ingrese la edad de la persona :${indice +1} ` ,(edad)=>{

        edades.push(parseInt(edad))

        pedrirEdades(cantidad,indice+1,callback)

    })

};

function mostrarEdades(){
    console.log("\n La lista de las edades registradas son:")

    let sumaEdades = 0;

    for (let i = 0; i < edades.length; i++) {

        console.log(`Persona ${i +1}: ${edades[i]} años`)
        sumaEdades += edades[i]
    }

    let promedio = sumaEdades /edades.length;

    console.log(`\n El promedio de edades es: ${promedio.toFixed(2)} años`)
    rl.close()
}

rl.question('Ingrese el numero de edades que va registrar:',(cantidad)=>{

    let total = parseInt(cantidad)

    pedrirEdades(total,0,mostrarEdades)


})


