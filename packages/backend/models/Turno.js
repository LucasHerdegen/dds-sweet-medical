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
    // un turno puede ser por una practica o una especialidad (excluyente) : Realizado

    constructor({medico, paciente, fechaHora, sede, practica, estado, especialidad})
    {
        if (!(medico instanceof Medico) || !(paciente instanceof Paciente) || !(fechaHora instanceof Date))
            throw new Error("Parámetros faltantes a la hora de construir Turno");
        if (practica instanceof Practica)
        {
            this.practica = practica;
            this.costo = practica.costo;
        }
        if (especialidad instanceof Especialidad)
        {
            this.especialidad = especialidad;
            this.costo = especialidad.costoConsulta;
        }
        else {
            throw new Error("No se asigno ni una practica ni una especialidad al turno");
        }

        this.medico = medico;
        this.paciente = paciente;
        this.fechaHora = fechaHora;
        this.sede = sede;
        
        this.estado = EstadoTurno.DISPONIBLE;
        this.historialEstados = [new CambioEstadoTurno({fechaHoraIngreso : new Date(), estado : EstadoTurno.DISPONIBLE,turno: this})];
    }
    // puede guardar ya un estado inicial cuando se crea y setear de default el estado como disponible : Realizado
    // Crear una notificación a la hora de actualizar el estado 
    /**
     * 
     * @param {EstadoTurno} nuevoEstado 
     * @param {Usuario} quien 
     * @param {string} motivo
     */
    actualizarEstado (nuevoEstado, quien, motivo)
    {
        this.estado = nuevoEstado;
        
        const cambioDeEstado = new CambioEstadoTurno({fechaHoraIngreso : new Date(), estado : EstadoTurno.DISPONIBLE,turno: this, usuario: quien, motivo: motivo});
        
        this.historialEstados.push(cambioDeEstado);
    }
};

