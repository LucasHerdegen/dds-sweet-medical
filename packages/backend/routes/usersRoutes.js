import { Router } from 'express';
import { usersController } from '../config/usersDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { userLoginSchema } from '../zod-schemas/users/userLoginSchema.js';

const router = Router({ mergeParams: true });

router.route('/login').post(validateSchema(userLoginSchema), usersController.login);

export default router;
