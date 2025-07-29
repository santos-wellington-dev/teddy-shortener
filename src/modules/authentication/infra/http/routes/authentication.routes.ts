import { Router } from 'express';

import { AuthenticationController } from '../controller/AuthenticationController';
import { asyncHandler } from '../../../../../shared/infra/http/middlewares/asyncHandler';
import { isAuth } from '../../../../../shared/infra/http/middlewares/isAuth';

const AuthenticationRouter = Router();
const authenticationController = new AuthenticationController();

AuthenticationRouter.post(
  '/login',
  asyncHandler(authenticationController.login),
  /*  #swagger.tags = ['Authentication']
      #swagger.summary = 'Realiza o login de um usuário'
      #swagger.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                email: {
                  type: 'string',
                  example: 'well2@teste.com'
                },
                password: {
                  type: 'string',
                  example: '123123@Abcde'
                }
              },
              required: ['email', 'password']
            }
          }
        }
      }
      #swagger.responses[200] = {
        schema: {
          "token": "eyJhbGciOiJIUzI1NiIsInR5cC",
          "user": {
            "id": "f3a709ec-035a-45fe-929b-8825867b405c",
            "email": "well2@teste.com",
            "name": "Wellington Santos"
          }
        }
      }
  */
);

AuthenticationRouter.patch(
  '/update-password',
  isAuth,
  asyncHandler(authenticationController.updatePassword),
  /*  #swagger.tags = ['Authentication']
      #swagger.summary = 'Atualiza a senha do usuário'
      #swagger.security = [{ bearerAuth: [] }]
      #swagger.parameters['body'] = {
        in: 'body',
        schema: {
          "oldPasswordr" : "111111",
          "password" : "123456",
          "confirmPassword": "123456" 
        }
      }
      #swagger.responses[200] = {
        schema: {
          "mensagem": "Senha atualizada com sucesso!"
        }
      }
  */
);

export { AuthenticationRouter };
