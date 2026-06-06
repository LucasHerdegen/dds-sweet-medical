import { UsersService } from '../services/UsersService.js';
import { errorStatusCodes } from '../utils/errorStatusCodes.js';

export class UsersController
{
	/** @type { UsersService } */
	service;

	constructor(service)
	{
		this.service = service;
	}

	login = async (req, res, next) =>
	{
		const serviceResponse = await this.service.login(req.body.username, req.body.password);

		if (!serviceResponse.success)
			return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

		return res.status(200).json(serviceResponse);
	};
}
