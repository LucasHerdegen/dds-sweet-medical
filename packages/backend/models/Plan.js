import {CoberturaEspecialidad} from "./CoberturaEspecialidad"
import {CoberturaPractica} from "./CoberturaPractica"



export class Plan {

    constructor({id , nombre , coberturasEspecialidad , coberturasPractica} )
    {

        this.validacion(id, nombre, coberturasEspecialidad, coberturasPractica) 

        this.id = id
        this.nobmre = nombre
        this.coberturasEspecialidad = []
        this.coberturasPractica = []
    }

    obtenerCobertura(cobertura)
    {
        if(!(cobertura instanceof CoberturaEspecialidad) || !(cobertura instanceof CoberturaPractica))
            throw new Error ("Se esperaba una instancia de CoberturaEspecialidad o CoberturaPractica");

        let laCobertura;
        if(cobertura instanceof CoberturaEspecialidad )
            laCobertura = this.coberturasEspecialidad.find(c => c.id === cobertura.id);

        laCobertura = this.coberturasPractica.find(c => c.id === cobertura.id);

        return laCobertura ? laCobertura.nivel : undefined;
    }

    validacion(id, nombre, coberturasEspecialidad, coberturasPractica)
    {
        if(typeof(id) != 'string' || typeof(nombre) != 'string' || typeof(coberturasEspecialidad) != 'object' || typeof(coberturasPractica) != 'object'){
            throw new Error("Parametros invalidos a la hora de construir una instacia de Plan");
        }
    }

}

