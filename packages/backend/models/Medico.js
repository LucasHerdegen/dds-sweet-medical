import {DisponibilidadHoraria} from "./DIsponibilidadHoraria.js"
import { Especialidad } from "./Especialidad.js";
import { Practica } from "./Practica.js";
import { Sede } from "./Sede.js";

function getKeyFromValue(object, value){
    return object.keys().find(k => object[k] === value);
}

export class Medico {
    /** @type {string} */ id;
    /** @type {string} */ usuario;
    /** @type {string} */ matricula;
    /** @type {string} */ nombre;
    /** @type {Especialidad[]} */ especialidades;
    /** @type {Practica[]} */ practicas;
    /** @type {Sede[]} */ sedes;
    /** @type {DisponibilidadHoraria[]} */ disponibilidades;

    /** 
     * @param {string} id
     * @param {string} usuario
     * @param {string} matricula 
     * @param {string} nombre*/
    constructor({id, usuario, matricula, nombre}) {
        if(!id || !usuario || !matricula || !nombre) throw new Error("Parámetros faltantes a la hora de construir la clase Medico");
        this.id = id
        this.usuario = usuario
        this.matricula = matricula
        this.nombre = nombre
        this.especialidades = []
        this.practicas = []
        this.sedes = []
        this.disponibilidades = []
    }

    /** @param {DisponibilidadHoraria} disponibilidad */ 
    definirDisponibilidad(disponibilidad) {
        if(!(disponibilidad instanceof DisponibilidadHoraria))
            throw new Error("Se esperaba una instancia de DisponibilidadHoraria");

        const diaYaTomado = this.disponibilidades.some(d => d.diaSemana === disponibilidad.diaSemana);
        
        if(diaYaTomado) {
            this.disponibilidades.forEach(d => {
                if(d.diaSemana === disponibilidad.diaSemana){
                    d.horaDesde = disponibilidad.horaDesde;
                    d.horaHasta = disponibilidad.horaHasta;
                }
            })
        }
        else{
            this.agregarDisponibilidad(disponibilidad);
        }
    }

    agregarDisponibilidad(disponibilidad) {
        this.disponibilidades.push(disponibilidad);
    }
}