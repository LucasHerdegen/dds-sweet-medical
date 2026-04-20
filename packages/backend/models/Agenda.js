import { Especialidad } from './Especialidad'
import { Practica } from './Practica'
import { Medico } from './Medico';
import { Turno } from './Turno'

export class Agenda
{
    /**
     * 
     * @param { Especialidad | Practica } motivoTurno 
     * @param { Medico } medico 
     * @returns { Turno[]} turnos
     */
    generarTurnosPara(motivoTurno, medico)
    {
       if (!(motivoTurno instanceof Especialidad) || !(motivoTurno instanceof Practica))
            throw new Error("El parametro 'motivoTurno' debe ser una instancia de 'Especialidad' o de 'Practica'");

       if (!(medico instanceof Medico))
            throw new Error("El parametro 'medico' es requerido");

       return motivoTurno instanceof Especialidad ?
          this.generarTurnosParaEspecialidad(motivoTurno, medico) : this.generarTurnosParaPractica(motivoTurno, medico);
    }

    /**
     * 
     * @param { Especialidad } motivoTurno 
     * @param { Medico } medico 
     * @returns { Turno[] }
     */
    generarTurnosParaEspecialidad(especialidad, medico) // metodo helper, no llamar por fuera!!
    {
          return [];
    }

    /**
     * 
     * @param { Practica } practica 
     * @param { Medico } medico 
     * @returns { Turno[] }
     */
    generarTurnosParaPractica(practica, medico) // metodo helper, no llamar por fuera!!
    {
          return [];
    }

    /**
     * @param {Medico} medico
     * @returns {Turno[]}
     */
    refrescarTurnosSegunDisponibilidadDe(medico)
    {
      if(!(medico instanceof Medico)) throw new Error("El parametro 'medico' debe ser una instancia de 'Medico'");

      // entrega 2

      return [];
    }
};