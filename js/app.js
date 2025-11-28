// JSON = JavaScript Object Notation. Es un formato de texto para almacenar y enviar datos

let resultado = {
   "nombre": "Daniel",
   "edad": 26,
   "activo": true,
   "hobbies": ["programar","leer","jugar"],
   "direccion": {
      "ciudad": "Lima",
      "pais": "Peru"
   }
}

console.log(resultado.hobbies[0])
// Objeto: la estructura de datos que contiene informacion en pares clave-valor

const persona = {
   nombre:"Jose",
   edad: 30,
   activo:true
}

console.log(persona)


// 

const user = {
   name: "Carlos",
   username: "carlosdev",
   password: 1234,
   usertype: 1
}

const json = JSON.stringify(user);
console.log(json)

const productos = [
   {id:1, nombre:"Teclado"},
   {id:2, nombre:"Mouse"}
]

console.log(JSON.stringify(productos))

localStorage.setItem("carrito",JSON.stringify(productos))


const obtenerCarrito = localStorage.getItem("carrito")
console.log('Obteniendo el carrito desde Localstorage:', obtenerCarrito)

// expiracion de un token

function guardarToken(token,expiresSeconds){
   const fecha = Date.now();
   const expiresAt = fecha + expiresSeconds*1000;

   const data = {
      token: token,
      expiresAt: expiresAt
   }

   localStorage.setItem('authtoken',JSON.stringify(data))
}

guardarToken("ABCXD18",3600)