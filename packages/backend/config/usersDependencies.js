import { UsersController } from '../controllers/UsersController';
import { Usuario } from '../mongoose-schemas/usuarios/usuarioSchema';
import { UsersRepository } from '../repositories/UsersRepository';
import { UsersService } from '../services/UsersService';

const usersRepository = new UsersRepository(Usuario);

const usersService = new UsersService(usersRepository);

export const usersController = new UsersController(usersService);
