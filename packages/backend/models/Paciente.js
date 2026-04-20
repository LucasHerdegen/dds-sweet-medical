import {Usuario} from "./Usuario.js"
import {ObraSocial} from "./ObraSocial.js"
import {Plan} from "./Plan.js"

export class Paciente
{
    /** @type {string} */ id;
    /** @type {Usuario} */ usuario;
    /** @type {string} */ dni; 
    /** @type {string} */ nombre;
    /** @type {ObraSocial} */ obraSocial;
    /** @type {Plan} */ plan;

    constructor({id, usuario, dni, nombre, obraSocial, plan})
    {
        if (typeof(id) !== "string" || !(usuario instanceof Usuario) || typeof(dni) !== "string" || typeof(nombre) !== "string" || !(obraSocial instanceof ObraSocial) || !(plan instanceof Plan)) 
            throw new Error("Parámetros faltantes a la hora de construir la clase Paciente");

        this.id = id;
        this.usuario = usuario;
        this.dni = dni;
        this.nombre = nombre;
        this.obraSocial = obraSocial;
        this.plan = plan;
    }
};