import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class TraductorFacade
{
	/** @type {Object} */ traducciones;
	/** @type {string} */ idioma;

	constructor()
	{
		this.idioma = process.env.IDIOMA || 'es';
		const ruta = join(__dirname, '../../traducciones', `${this.idioma}.json`);
		this.traducciones = JSON.parse(readFileSync(ruta, 'utf-8'));
	}

	traducir(clave, params = {})
	{
		const partes = clave.split('.');
		let template = this.traducciones;
		for (const parte of partes)
		{
			template = template?.[parte];
		}
		if (!template)
			return `Notificación: ${clave}`;
		return template.replace(/\{(\w+)\}/g, (_, key) => params[key] ?? key);
	}
}
