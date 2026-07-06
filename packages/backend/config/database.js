import mongoose, { mongo } from 'mongoose';
import 'dotenv/config';

export const connectToDatabase = async () => {
    try {
        const uri = process.env.MONGO_URI || 
            `mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}?authSource=admin&retryWrites=false`;

        await mongoose.connect(uri);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

export const disconnectToDatabase = async () =>
{
	try
	{
		await mongoose.disconnect();
	} catch (error)
	{
		console.log(error);
		process.exit(1);
	}
};
