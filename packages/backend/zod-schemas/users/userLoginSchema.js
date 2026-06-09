import { z } from 'zod';

export const userLoginSchema = z.object({
	username: z.string().min(3, 'The username must have at least 3 characters'),
	password: z.string().min(3, 'The password must have at least 3 characters')
});
