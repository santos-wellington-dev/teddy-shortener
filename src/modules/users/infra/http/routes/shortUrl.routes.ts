import { Router } from 'express';

import { asyncHandler } from '../../../../../shared/infra/http/middlewares/asyncHandler';
import { ShortUrlController } from '../controller/ShortUrlController';
import { optionalAuth } from '../../../../../shared/infra/http/middlewares/optionalAuth';
import { isAuth } from '../../../../../shared/infra/http/middlewares/isAuth';

const ShortUrlRouter = Router();
const shortUrlController = new ShortUrlController();

ShortUrlRouter.post(
  '/',
  optionalAuth,
  asyncHandler(shortUrlController.create),
  /*  #swagger.tags = ['User']
      #swagger.summary = 'Cria uma URL encurtada'
      #swagger.security = [{ bearerAuth: [] }]
      #swagger.parameters['body'] = {
        in: 'body',
        schema: {
          "originalUrl": "https://teddy360.com.br/material/marco-legal-das-garantias-sancionado-entenda-o-que-muda/"
        }
      }
      #swagger.responses[201] = {
        schema: {
          "shortUrl": "http://localhost/uBhSKa",
          "shortCode": "uBhSKa",
          "originalUrl": "https://teddy360.com.br/material/marco-legal-das-garantias-sancionado-entenda-o-que-muda/"
        }
      }
  */
);

ShortUrlRouter.get(
  '/my-urls',
  isAuth,
  asyncHandler(shortUrlController.getAllByUser),
  /*  #swagger.tags = ['ShortUrl']
      #swagger.summary = 'Obtém todas as URLs encurtadas do usuário logado'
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
      #swagger.parameters['code'] = {
        in: 'query',
        name: 'filter[code]',
        description: 'Código da URL encurtada',
        required: false,
        type: 'string'
      }
      #swagger.parameters['originalUrl'] = {
        in: 'query',
        name: 'filter[originalUrl]',
        description: 'URL original',
        required: false,
        type: 'string'
      }
      #swagger.parameters['shortUrl'] = {
        in: 'query',
        name: 'filter[shortUrl]',
        description: 'URL encurtada',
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
              "id": "0233813e-e7fc-47d7-8e93-e412d65585d8",
              "code": "dZKct1",
              "originalUrl": "https://teddy360.com.br/material/marco-legal-das-garantias-sancionado-entenda-o-que-muda1/",
              "shortUrl": "http://localhost/dZKct1",
              "createdAt": "2025-07-27T16:01:23.219Z",
              "updatedAt": "2025-07-27T16:01:23.219Z",
              "userId": "20f87917-2c81-4878-b401-cfabad336f4d",
              "userName": "Wellington Santos",
              "userEmail": "well3@teste.com",
              "accessCount": 0
            }
          ]
        }
      }
  */
);

ShortUrlRouter.patch(
  '/:id',
  isAuth,
  asyncHandler(shortUrlController.update),
  /*  #swagger.tags = ['ShortUrl']
      #swagger.summary = 'Atualiza o endereço de destino de uma URL encurtada'
      #swagger.security = [{ bearerAuth: [] }]
      #swagger.parameters['id'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'ID da URL encurtada'
      }
      #swagger.parameters['body'] = {
        in: 'body',
        schema: {
          "originalUrl": "https://teddy360.com.br/novo-endereco/"
        }
      }
      #swagger.responses[200] = {
        schema: {
          "id": "dbda6125-1773-4170-8ef6-24fa908521cc",
          "code": "uBhSKa",
          "originalUrl": "https://teddy360.com.br/novo-endereco/",
          "shortUrl": "http://localhost/uBhSKa",
        }
      }
  */
);

ShortUrlRouter.delete(
  '/:id',
  isAuth,
  asyncHandler(shortUrlController.delete),
  /*  #swagger.tags = ['ShortUrl']
      #swagger.summary = 'Deleta uma URL encurtada (soft delete)'
      #swagger.security = [{ bearerAuth: [] }]
      #swagger.parameters['id'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'ID da URL encurtada'
      }
      #swagger.responses[200] = {
        schema: {
          "message": "URL encurtada deletada com sucesso"
        }
      }
  */
);

ShortUrlRouter.get(
  '/:code',
  asyncHandler(shortUrlController.redirect),
  /*  #swagger.tags = ['ShortUrl']
      #swagger.summary = 'Redireciona para a URL original e registra o acesso'
      #swagger.parameters['code'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'Código da URL encurtada'
      }
      #swagger.responses[302] = {
        description: 'Redirecionamento para a URL original'
      }
  */
);

export { ShortUrlRouter };
