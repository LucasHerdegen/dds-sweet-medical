/**
 * @param { string } horaMinutos
 */
export const convertirAMinutos = horaMinutos =>
{
	const [hora, minutos] = horaMinutos.split(':').map(Number);
	return hora * 60 + minutos;
};

/**
 * @param { number } minutosTotales
 */
export const convertirAHoraMinutos = minutosTotales =>
{
	const horas = Math.floor(minutosTotales / 60);
	const minutos = minutosTotales % 60;

	return [horas, minutos];
};

/**
 * @param { DiaSemana } dia
 */
export const convertirANumeroDeDiaSemana = dia =>
{
	switch (dia)
	{
		case 'lunes':
			return 1;
		case 'martes':
			return 2;
		case 'miercoles':
			return 3;
		case 'jueves':
			return 4;
		case 'viernes':
			return 5;
		case 'sabado':
			return 6;
		case 'domingo':
			return 7;
	}
};

export const convertirADiaDeSemanaNumero = numero =>
{
	switch (numero)
	{
		case 1:
			return 'lunes';
		case 2:
			return 'martes';
		case 3:
			return 'miercoles';
		case 4:
			return 'jueves';
		case 5:
			return 'viernes';
		case 6:
			return 'sabado';
		case 7:
			return 'domingo';
	}
};
