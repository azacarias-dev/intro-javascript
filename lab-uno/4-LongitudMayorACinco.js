/**
 *  ALESSANDRO FELIPE ZACARIAS OXCAL - 2024007
 */

var palabra = "Hola Mundo"

function longitudMayorACinco(palabra){
    if (palabra.length >= 5){
        console.log("La palabra '"+palabra+"' tiene mas de cinco caracteres.")
    } else {
        console.log("La palabra '"+palabra+"' tiene menos de cinco caracteres.")
    }
}

console.log(longitudMayorACinco(palabra))