export class AppError extends Error
{
	public code: number;
	public details: string;

	constructor(code: number, details: string, message: string)
	{
		super(message);
		this.code = code;
		this.details = details;

		this.name = 'AppError';

		Object.setPrototypeOf(this, new.target.prototype);
	}
}
