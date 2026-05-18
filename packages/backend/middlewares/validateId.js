import { isValidObjectId } from 'mongoose';

/**
 * Middleware que valida si un parametro es un ObjectId valido de Mongo, cancelen Mongo.
 * @param {string} paramName
 * @returns {Function}
 */
export const validateId = (paramName = 'id') => (req, res, next) =>
{
	const id = req.params[paramName];

	if (!id || !isValidObjectId(id))
	{
		return res.status(400).json({
			success: false,
			reason: 'BAD_REQUEST',
			message: `El parametro '${paramName}' debe ser un id valido`
		});
	}

	next();
};
