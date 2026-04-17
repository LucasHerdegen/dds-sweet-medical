import {DisponibilidadHoraria} from "./DIsponibilidadHoraria.js"


export class Medico {
    constructor({id, usuario, matricula, nombre}) {
        this.id = id
        this.usuario = usuario
        this.matricula = matricula
        this.nombre = nombre
        this.especialidades = []
        this.practicas = []
        this.sedes = []
        this.disponibilidades = []
    }

    definirDisponibilidad(disponibilidad) {
        if(!(disponibilidad instanceof DisponibilidadHoraria)){
            throw new Error("Se esperaba una instancia de DisponibilidadHoraria");
        }

        const disponibilidadExistente = this.disponibilidades.find(d => d.diaSemana === disponibilidad.diaSemana);
        
        if(disponibilidadExistente) {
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

    agregarPractica(practica) {
        this.practicas.push(practica);
    }

    agregarEspecialidad(especialidad) {
        this.especialidades.push(especialidad);
    }

    agregarSede(sede) {
        this.sedes.push(sede);
    }
}