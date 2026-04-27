export class Sede{

    constructor({nombre, direccion})
    {
        this.validar(nombre, direccion)

        this.nombre = nombre
        this.direccion = direccion
    }
    // se puede agregar una validacion de una direccion 
    validar(nombre, direccion)
    {
        if(typeof(nombre) != 'string' || typeof(direccion) != 'string' ){
            throw new Error("Parametros invalidos a la hora de construir una instacia de Sede");
        }
    }
    
}
