export class PacienteRepository
{
	constructor(dataBase)
	{
		this.dataBase = dataBase;
	}

	findPatient(idPaciente)
	{
		return this.dataBase.find(p => p.id === idPaciente);
	}
}