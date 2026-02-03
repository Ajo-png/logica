let numeros = [];

for(let i=0; i<3; i++){
    let numero = parseInt(prompt("Ingrese un número:"));
    numeros.push(numero);
}


const numeroRepetido3Veces = numeros => numeros.length === 0 || numeros.every( numero => numero === numeros[0])

if(numeroRepetido3Veces(numeros) != false){
    console.log("Todos los numeros son iguales")
} 
else{    
    const numerosOrdenados = numeros.sort()
    console.log(numerosOrdenados)   
    console.log(numerosOrdenados.reverse())
}



