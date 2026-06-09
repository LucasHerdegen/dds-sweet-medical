export const globalErrorHandler = (err, req, res, next) =>
{
	console.error(err);
	const statusCode = err.status || 500;
	res.status(statusCode).json({ status: 'fail', message: err.message || 'Something went wrong...' });
};
