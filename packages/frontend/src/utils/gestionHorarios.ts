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

export const haySolapamiento = (
	horaDesde1: string,
	horaHasta1: string,
	horaDesde2: string,
	horaHasta2: string
): boolean =>
{
	const inicio1 = convertirAMinutos(horaDesde1);
	const fin1 = convertirAMinutos(horaHasta1);

	const inicio2 = convertirAMinutos(horaDesde2);
	const fin2 = convertirAMinutos(horaHasta2);

	return inicio1 < fin2 && inicio2 < fin1;
};

export const INTERVALO_HORARIO = 30;
export const HORARIOS = generarHorarioPorIntervalo(INTERVALO_HORARIO);
export const LONGITUD_TIEMPO = 80;
