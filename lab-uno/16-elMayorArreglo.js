/**
 *  ALESSANDRO FELIPE ZACARIAS OXCAL - 2024007
 */

var listaNumeros = [10,38,6,8]
var numeroMayor = 0

function elMayorEnElArreglo(listaNumeros){
    for (let i = 0; i < listaNumeros.length; i++) {
        if (listaNumeros[i] > numeroMayor){
            numeroMayor = listaNumeros[i]
        }
    }
    console.log("El numero mayor de la lista es: "+numeroMayor)
}

console.log(elMayorEnElArreglo(listaNumeros))