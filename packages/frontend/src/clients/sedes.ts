const timeoutMock: number = 2000;
const sedes: Sede[] = [
	{
		id: 'xjkfsfhiperfgisdfsdfu3r2613',
		nombre: 'Hospital Dr Dennis Ritchie',
		direccion: 'Av de C'
	},
	{
		id: '412314343tret325dsgs354wefsdf1',
		nombre: 'Hospital Dr Bjarne Stroustrup',
		direccion: 'Av de C++'
	},
	{
		id: 'fkojafklsdfjkl09843984jhsdf',
		nombre: 'Hospital Dra Liskov',
		direccion: 'Av de los principios SOLID'
	},
	{
		id: 'kowjko3oiu98324u9dfsafj1i481894djasd',
		nombre: 'Hospital Dra Grace Murray Hopper',
		direccion: 'Av Cobol'
	}
];

export interface Sede
{
	id: string;
	nombre: string;
	direccion: string;
}

export async function obtenerSedes(): Promise<Sede[]>
{
	return new Promise(resolve =>
		setTimeout(() =>
		{
			resolve(sedes);
		}, timeoutMock)
	);
}
