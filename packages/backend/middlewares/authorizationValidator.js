import { verify } from 'jsonwebtoken';

export const authorizationValidator = (req, res, next) =>
{
	const authorizationHeader = req.headers.authorization;

	if (!authorizationHeader || !authorizationHeader.startsWith('Bearer '))
		return res.status(401).json({ message: 'Invalid JWT format' });

	const token = authorizationHeader.split(' ')[1];

	try
	{
		const decodedJwt = verify(token, process.env.JWT_SECRET);
		req.user = decodedJwt;
	} catch (error)
	{
		return res.status(401).end();
	}

	next();
};
