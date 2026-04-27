
export class Usuario
{
    /** @type {string} */ id;
    /** @type {string} */ nombreUsuario;
    /** @type {string} */ password;

    /** @param {string} id*/
    /** @param {string} nombreUsuario*/
    /** @param {string} password*/
    constructor({id, nombreUsuario, password})
    {
        if(!id || !nombreUsuario || !password)
            throw new Error("Parámetros faltantes a la hora de construir la clase Usuario");
        
        this.id = id;
        this.nombreUsuario = nombreUsuario;
        this.password = password;
    }
}