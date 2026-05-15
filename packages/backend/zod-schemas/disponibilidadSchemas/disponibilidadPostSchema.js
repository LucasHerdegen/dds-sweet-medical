import { z } from 'zod';
import { disponibilidadSchema } from './disponibilidadSchema';

export const disponibilidadPostSchema = z.array(disponibilidadSchema);
