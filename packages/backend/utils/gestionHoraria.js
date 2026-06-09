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
		case 'domingo':
			return 0;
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
	}
};

export const convertirADiaDeSemanaNumero = numero =>
{
	switch (numero)
	{
		case 0:
			return 'domingo';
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
	}
};

/**
 * @param { Date } dia
 * @returns Date
 */
export const obtenerDiaProximoMes = dia =>
{
	const diaActual = new Date(dia);
	diaActual.setMonth(diaActual.getMonth() + 1);
	return new Date(diaActual);
};

/**
 * @param { Date } dia
 * @retruns Date
 */
export const obtenerDiaProximaSemana = dia =>
{
	const diaActual = new Date(dia);
	diaActual.setDate(diaActual.getDate() + 7);
	return new Date(diaActual);
};
