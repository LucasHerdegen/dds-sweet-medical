import { AppError } from "./base.errors";

export class SolapamientoError extends AppError
{
    constructor(code: number, details: string, message: string)
    {
        super(code, details, message);
    }
}