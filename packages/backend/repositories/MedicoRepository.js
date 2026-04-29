export class ServicesRepository
{
	dbContext;

	constructor(dbContext)
	{
		this.dbContext = dbContext;
	}

	// getMedico = async id => this.dbContext.medicos.find(m => m.id === id);

	// updateMedico = async medico =>
	// {
	// };
}
