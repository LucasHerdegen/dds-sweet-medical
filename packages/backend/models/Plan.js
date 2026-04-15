import {CoberturaEspecialidad} from "./CoberturaEspecialidad"
import {CoberturaPractica} from "./CoberturaPractica"



export class Plan {

    constructor(id , nombre , coberturasEspecialidad = [], coberturasPractica = [] ){
        this.id = id
        this.nobmre = nombre
        this.coberturasEspecialidad = coberturasEspecialidad
        this.coberturasPractica = coberturasPractica
    }

    obtenerCobertura(cobertura){
        if(!(cobertura instanceof CoberturaEspecialidad) || !(cobertura instanceof CoberturaPractica))
            throw new Error ("Se esperaba una instancia de CoberturaEspecialidad o CoberturaPractica")

        let laCobertura
        if(cobertura instanceof CoberturaEspecialidad )
            laCobertura = this.coberturasEspecialidad.find(c => c.id === cobertura.id)

        laCobertura = this.coberturasPractica.find(c => c.id === cobertura.id)

        return laCobertura ? laCobertura.nivel : undefined
    }
}