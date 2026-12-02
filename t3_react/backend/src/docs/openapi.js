export const openapi = {
  openapi: '3.0.0',
  info: { title: 'GD Hub API', version: '1.0.0', description: 'API de autenticación de GD Hub' },
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
  },
  paths: {
    '/api/auth/login': {
      post: {
        summary: 'Iniciar sesión',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: {
            type: 'object',
            properties: { email: { type: 'string', example: 'admin@gd.com' }, password: { type: 'string', example: 'Admin123' } },
          } } },
        },
        responses: { 200: { description: 'Devuelve token y usuario' }, 401: { description: 'Credenciales incorrectas' } },
      },
    },
    '/api/auth/me': {
      get: { summary: 'Usuario autenticado', security: [{ bearerAuth: [] }], responses: { 200: { description: 'OK' }, 401: { description: 'Token requerido o inválido' } } },
    },
    '/api/admin/users': {
      get: { summary: 'Listar usuarios (solo admin)', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Lista de usuarios' }, 403: { description: 'Sin permiso' } } },
    },
  },
};