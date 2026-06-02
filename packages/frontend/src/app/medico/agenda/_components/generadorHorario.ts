export function generarHorarioPorIntervalo(intervalo: number): string[]
{
	const intervalos: string[] = [];
	let minutoFinal = 1440;

	for (let minutosActuales = 0; minutosActuales < minutoFinal; minutosActuales += intervalo)
	{
		const horas = Math.floor(minutosActuales / 60);
		const minutos = minutosActuales % 60;

		const horaFormateada = `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}`;

		intervalos.push(horaFormateada);
	}

	return intervalos;
}
