// Promesas en Javascript

// Una promesa es un objeto que representa la eventual finalizacion (o fallo)
// de una operacion asincrona

// Estados de una promesa:
// 1. Pendiente (Pending): Estado inicial, ni cumplida ni rechazada
// 2. Cumplida (Fulfilled): La operacion se completo con exito
// 3. Rechazada (Rejected): La opracion falló

// Estructura Basica de una Promesa:
const miPromesa = new Promise((resolve, reject) => {
    // Operacion Asincrona
    // const success = false // Simulacion de Exito o fracaso 
    setTimeout(() => {
        const success = true


        if(success){
            resolve('La operacion se realizo con exito')
        } else {
            reject('La operacion no se pudo realizar con exito')
        }

    }, 3000)

    
})

// Utilizacion de la Promesa
miPromesa
    .then((result) => {
        console.log(result)
    })
    .catch((error) => {
        console.log(error)
    })

console.log("Hola Mundo....")


const miPromesa2 = new Promise((resolve, reject) => {
    resolve(2)
})

miPromesa2
    .then((num) => {
        console.log(num)
        return num ** 2
    })
    .then((num) => {
        console.log(num)
        return num ** 2
    })
    .finally(() => {
        console.log('Operacion finalizada')
    })

// Fetch API en Javascript

// Estructura Basica de una Solicitud Fetch:
fetch('https://api.example.com/midata', {
    method: 'GET', // GET, POST, PUT, DELETE
    body: JSON.stringify(data), // data es un string
    headers: {
        'Content-Type': 'application/json',
    /*  
        'Content-Type': 'text/plain',
        'Content-Type': 'text/html',
        'Content-Type': 'image/png', 
    */
    }
}) // url de la peticion
    .then((response) => { // Manejo de la Respuesta

        if(!response.ok){ // true o false
            throw new Error('Error en la consulta de los datos')
        }

        return response.json() // Parsar la respuesta como JSON
    }) 
    .then((dataJSON) => {
        console.log(dataJSON)
    })
    .catch((error) => {
        console.log(error) // Error en la consulta de los datos
    })