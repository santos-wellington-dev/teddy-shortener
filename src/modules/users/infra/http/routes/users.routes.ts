import { Router } from 'express';

import { UsersController } from '../controller/UsersController';
import { asyncHandler } from '../../../../../shared/infra/http/middlewares/asyncHandler';

const UsersRouter = Router();
const usersController = new UsersController();

UsersRouter.post(
  '/',
  asyncHandler(usersController.create),
  /*  #swagger.tags = ['User']
      #swagger.summary = 'Cria um usuário no sistema'
      #swagger.security = [{ bearerAuth: [] }]
      #swagger.parameters['body'] = {
        in: 'body',
        schema: {
          "name": "Wellington Santos",
          "email": "well@teste.com",
          "password": "123123@Abcde",
          "confirmPassword": "123123@Abcde"
        }
      }
      #swagger.responses[201] = {
        schema: {
          "name": "Wellington Santos",
          "email": "well@teste.com",
          "updatedAt": "2025-07-25T23:04:33.191Z",
          "id": "dbda6125-1773-4170-8ef6-24fa908521cc",
          "createdAt": "2025-07-25T23:04:33.191Z",
          "deletedAt": null
        }
      }
  */
);

UsersRouter.get(
  '/:id',
  asyncHandler(usersController.getUserById),
  /*  #swagger.tags = ['User']
      #swagger.summary = 'Obtém um usuário pelo ID'
      #swagger.security = [{ bearerAuth: [] }]
      #swagger.parameters['id'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'ID do usuário'
      }
      #swagger.responses[200] = {
        schema: {
            "id": "dbda6125-1773-4170-8ef6-24fa908521cc",
            "createdAt": "2025-07-25T23:04:33.191Z",
            "updatedAt": "2025-07-27T15:17:56.887Z",
            "name": "Wellington Santos",
            "email": "well@teste.com"
          }
        }
      }
  */
);

UsersRouter.get(
  '/',
  asyncHandler(usersController.getAllUser),
  /*  #swagger.tags = ['User']
      #swagger.summary = 'Obtém todos os usuários'
      #swagger.security = [{ bearerAuth: [] }]
      #swagger.parameters['page'] = {
        in: 'query',
        description: 'Número da página que deseja acessar',
        required: 'false',
        type: 'number'
      }
      #swagger.parameters['size'] = {
        in: 'query',
        description: 'Quantidade dos itens que deseja trazer',
        required: 'false',
        type: 'number'
      }
      #swagger.parameters['name'] = {
        in: 'query',
        name: 'filter[name]',
        description: 'Nome do usuário',
        required: false,
        type: 'string'
      }
      #swagger.parameters['email'] = {
        in: 'query',
        name: 'filter[email]',
        description: 'Email do usuário',
        required: false,
        type: 'string'
      }
      #swagger.responses[200] = {
        schema: {
          "currentPage": 1,
          "totalItems": 1,
          "totalPages": 1,
          "content": [
            {
              "id": "dbda6125-1773-4170-8ef6-24fa908521cc",
              "createdAt": "2025-07-25T23:04:33.191Z",
              "updatedAt": "2025-07-27T15:17:56.887Z",
              "name": "Wellington Santos",
              "email": "well@teste.com"
            }
          ]
        }
      }
  */
);

UsersRouter.put(
  '/:id',
  asyncHandler(usersController.update),
  /*  #swagger.tags = ['User']
      #swagger.summary = 'Atualiza um usuário no sistema'
      #swagger.security = [{ bearerAuth: [] }]
      #swagger.parameters['id'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'ID do usuário'
      }
      #swagger.parameters['body'] = {
        in: 'body',
        schema: {
          "name": "Wellington Santos Updated",
          "email": "well_updated@teste.com"
        }
      }
      #swagger.responses[200] = {
        schema: {
          "id": "dbda6125-1773-4170-8ef6-24fa908521cc",
          "name": "Wellington Santos Updated",
          "email": "well_updated@teste.com",
          "updatedAt": "2025-07-25T23:22:30.147Z"
        }
      }
  */
);

UsersRouter.delete(
  '/:id',
  asyncHandler(usersController.delete),
  /*  #swagger.tags = ['User']
      #swagger.summary = 'Deleta um usuário no sistema'
      #swagger.security = [{ bearerAuth: [] }]
      #swagger.parameters['id'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'ID do usuário'
      }
      #swagger.responses[200] = {
        schema: {
          "message": "Usuário deletado com sucesso"
        }
      }
  */
);

export { UsersRouter };
