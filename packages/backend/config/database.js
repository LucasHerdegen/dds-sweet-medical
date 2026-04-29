import mongoose from 'mongoose';
import 'dotenv/config';

export const connectToDatabase = async () =>
{
	try
	{
		await mongoose.connect(
			`mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}?authSource=admin`
		);
	} catch (error)
	{
		console.error(error);
		process.exit(1);
	}
};
