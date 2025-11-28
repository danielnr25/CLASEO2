// FETCH API: funcion nativa que nos permite realizar peticiones HTTP
// https://jsonplaceholder.typicode.com/users

fetch("https://jsonplaceholder.typicode.com/users")
   .then(res => res.json())
   .then(data =>console.log(data))
   .catch(err => console.error(err))

// request: es todo lo que el cliente envia al servidor
// response: es lo que el servidor devuelve al cliente despues de procesar el request


// async: convertir una funcion en asincrona, permitir usar await dentro.
// await: sirve para separar a que una promesa termine, sin usar (then())

// pending: esperando
// rejected: fallo
// fulfilled: se resolvio


async function cargarDatos(){
   const solicitud = await fetch("https://jsonplaceholder.typicode.com/users") // hacemos la peticion esperamos a que nos responda el servidor
   const datos = await solicitud.json(); // una vez teniendo respuesta obtenemos los datos
   console.log(datos)
}
cargarDatos(); // llamar a la funcion

// try - catch

async function obtenerDatos(){
   try {
      const solicitud = await fetch("https://jsonplaceholder.typicode.com/users")
      if(!solicitud.ok){
         throw new Error(`El estado de la solicitud es: ${solicitud.statusText}`)
      }

      const datos = await solicitud.json();
      console.log(datos)

   } catch (error) {
      console.error("Falló la carga:",error.message)
   }finally{
     console.log('siempre se ejecuta error - correcto')
   }
}

obtenerDatos();
