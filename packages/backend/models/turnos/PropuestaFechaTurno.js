export class PropuestaFechaTurno
{
	constructor(fechaPropuesta, propuestoPor, confirmador)
	{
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
