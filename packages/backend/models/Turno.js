import { EstadoTurno } from "./EstadoTurno.js";
import { Medico } from "./Medico.js"
import {Paciente} from "./Paciente.js";
import { Practica } from "./Practica.js";
import { CambioEstadoTurno } from "./CambioEstadoTurno.js"
import { Especialidad } from "./Especialidad.js";

export class Turno
{  
    /** @type {string} */ id;
    /** @type {Medico} */ medico;
    /** @type {Paciente} */ paciente;
    /** @type {Date} */ fechaHora;
    /** @type {Sede} */ sede;
    /** @type {Practica} */ practica;
    /** @type {EstadoTurno} */ estado;
    /** @type {CambioEstadoTurno[]} */ historialEstados;
    /** @type {Especialidad} */ especialidad;
    /** @type {number} */ costo;
    // un turno puede ser por una practica o una especialidad (excluyente)
    // costo no deberia llegar, tiene q venir de especialidad o practica 
    constructor({id, medico, paciente, fechaHora, sede, practica, estado, especialidad, costo})
    {
        if (typeof(id) !== "string" || !(medico instanceof Medico) || !(paciente instanceof Paciente) || !(fechaHora instanceof Date) || !(practica instanceof Practica) || !(especialidad instanceof Especialidad) || typeof(costo) !== "number")
            throw new Error("Parámetros faltantes a la hora de construir Turno");

        this.id = id;
        this.medico = medico;
        this.paciente = paciente;
        this.fechaHora = fechaHora;
        this.sede = sede;
        this.practica = practica;
        this.especialidad = especialidad;
        this.costo = costo;
        this.estado = estado;
        this.historialEstados = [];
    }
    // puede guardar ya un estado inicial cuando se crea y setear de default el estado como disponible 
    /**
     * 
     * @param {EstadoTurno} nuevoEstado 
     * @param {Usuario} quien 
     * @param {string} motivo
     */
    actualizarEstado (nuevoEstado, quien, motivo)
    {
        this.estado = nuevoEstado;
        
        const cambioDeEstado = new CambioEstadoTurno(new Date(), nuevoEstado, this, quien, motivo);
        
        this.historialEstados.push(cambioDeEstado);
    }
};

