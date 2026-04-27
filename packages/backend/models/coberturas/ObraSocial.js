
export class ObraSocial
{

    constructor({nombre})
    {
        this.validar(nombre);

        this.nombre = nombre;
        this.planes = [];
    }

    validar(nombre)
    {
        if(typeof(nombre) != 'string')
            throw new Error ("Parametros invalidos a la hora de construir una instacia de Obra Social");
        
    }
}