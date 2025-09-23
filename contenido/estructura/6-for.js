/**
 * FOR ciclo PARA
 */

// for | for-of | for-in

let List = ["eat","sleep","code","repeat"]

for (let i = 0; i < List.length; i++) {
    console.log(List [i]);
}

console.log("-----------------------------")
//for-of [{(FOR EACH)}]
let canasta = ["manzana","pera","naranja","uva"]
for (fruta of canasta){
    console.log(fruta)
}

// for-in: iterar sobre las propiedades de un objeto
const listaDeCompras = {
    nombre: "manzana",
    costo: 3.4,
    cantidad: 12,
    marca: "manzanita feliz"
}

console.log("-----------------------------")
for (fruta in listaDeCompras) {
    console.log(`${fruta} : ${listaDeCompras[fruta]}`)
}

console.log("-----------------------------")
for (fruta of listaDeCompras) {
    console.log(fruta)//erro que lista de compras no es iterable
}