import { Sede } from '../../models/establecimientos/Sede.js';

export class SedeMapper
{
	/**
	 * @param {*} documentSede
	 * @returns Sede
	 */
	static toDomain = documentSede =>
	{
		if (!documentSede) return null;
		
		const sede = new Sede({ nombre: documentSede.nombre, direccion: documentSede.direccion });
		sede.id = documentSede._id;

		return sede;
	};

	/**
	 * @param {Sede} sede
	 */
	static toPersist = sede =>
	{
		return {
			_id: sede.id,
			nombre: sede.nombre,
			direccion: sede.direccion
		};
	};
}
