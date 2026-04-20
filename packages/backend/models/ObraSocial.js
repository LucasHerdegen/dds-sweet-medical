
export class ObraSocial
{

    constructor({id , nombre})
    {

        this.validar(id, nombre);

        this.id = id;
        this.nombre = nombre;
        this.planes = [];
    }

    validar(id, nombre)
    {
        if(typeof(id) != 'string' || typeof(nombre) != 'string')
            throw new Error ("Parametros invalidos a la hora de construir una instacia de Obra Social");
        
    }
}