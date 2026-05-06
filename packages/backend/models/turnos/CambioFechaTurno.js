export class CambioFechaTurno
{
	constructor(turno, fechaPropuesta, propuestoPor, confirmador)
	{
		this.turno = turno;
		this.fechaPropuesta = fechaPropuesta;
		this.pendiente = true;
		this.aceptado = false;
		this.propuestoPor = propuestoPor;
		this.confirmador = confirmador;
	}

	cerrar(aceptado)
	{
		this.aceptado = aceptado;
		this.pendiente = false;
	}
}
