
export class ObraSocial
{

    constructor({id , nombre , planes})
    {

        this.validar(id, nombre, planes);

        this.id = id;
        this.nombre = nombre;
        this.planes = [];
    }

    validar(id, nombre, planes)
    {
        if(typeof(id) != 'string', typeof(nombre) != 'string', typeof(planes) != 'object')
            throw new Error ("Parametros invalidos a la hora de construir una instacia de Obra Social");
        
    }
}