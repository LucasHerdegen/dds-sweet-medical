export function generarHorarioPorIntervalo(intervalo: number, minutoInicio: number = 0, minutoFinal: number = 1440): string[]
{
	const intervalos: string[] = [];

	for (let minutosActuales = 0; minutosActuales < minutoFinal; minutosActuales += intervalo)
	{
		const horas = Math.floor(minutosActuales / 60);
		const minutos = minutosActuales % 60;

		const horaFormateada = `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}`;

		intervalos.push(horaFormateada);
	}

	return intervalos;
}

export const convertirAMinutos = (formatoHora: string): number =>
{
	const [horas, minutos] = formatoHora.split(':').map(Number);

	return (horas * 60) + minutos;
};
