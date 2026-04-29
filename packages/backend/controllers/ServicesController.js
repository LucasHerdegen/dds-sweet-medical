/**
 * @author LH
 */

export class ServicesController
{
	service;

	constructor(service)
	{
		this.service = service;
	}

	// createService = async (req, res, next) =>
	// {
	// 	try
	// 	{
	// 		const newService = await this.service.createService(req.params.id, req.body);

	// 		return res.status(201).json(newService);
	// 	} catch (error)
	// 	{
	// 		next(error);
	// 	}
	// };
}
