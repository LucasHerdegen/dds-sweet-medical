import { z } from 'zod';
import { disponibilidadSchema } from './disponibilidadSchema.js';

export const disponibilidadPostSchema = z.array(disponibilidadSchema);
