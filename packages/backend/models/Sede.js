export class Sede{

    constructor({id , nombre , direccion}){
        this.validar(id, nombre, direccion)

        this.id = id
        this.nombre = nombre
        this.direccion = direccion
    }
    // se puede agregar una validacion de una direccion 
    validar(id, nombre, direccion){
        if(typeof(id) != 'string' || typeof(nombre) != 'string' || typeof(direccion) != 'string' ){
            throw new Error("Parametros invalidos a la hora de construir una instacia de Sede");
        }
    }
    
}
