const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "API Docs",
    version: "1.0.0",
  },
  servers: [{ url: "/" }],
  components: {
    securitySchemes: {
      cookieAuth: {
        type: "apiKey",
        in: "cookie",
        name: "token",
      },
    },
  },
  paths: {
    "/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "username", "email", "phone", "password", "confirmPassword"],
                properties: {
                  name: { type: "string", example: "usef" },
                  username: { type: "string", example: "usefuser" },
                  email: { type: "string", example: "usef@gmail.com" },
                  phone: { type: "string", example: "09123456789" },
                  password: { type: "string", example: "12345" },
                  confirmPassword: { type: "string", example: "12345" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Created" },
          402: { description: "User exists" },
          422: { description: "Validation error" },
          500: { description: "Server error" },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", example: "usef@gmail.com" },
                  password: { type: "string", example: "12345" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Success" },
          402: { description: "Incorrect password" },
          404: { description: "User not found" },
          422: { description: "Validation error" },
        },
      },
    },
    "/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get current user",
        security: [{ cookieAuth: [] }],
        responses: {
          200: { description: "OK" },
          401: { description: "Invalid token" },
          404: { description: "Not logged in" },
        },
      },
    },
    "/admin/userwaitlist": {
      get: {
        tags: ["Admin"],
        summary: "Get waitlist users",
        security: [{ cookieAuth: [] }],
        responses: {
          200: { description: "OK" },
          401: { description: "Unauthorized" },
          403: { description: "Forbidden" },
          404: { description: "Not logged in" },
        },
      },
    },
    "/admin/acceptuser/{id}": {
      post: {
        tags: ["Admin"],
        summary: "Accept user",
        security: [{ cookieAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "OK" },
          401: { description: "Unauthorized" },
          403: { description: "Forbidden" },
          404: { description: "Not logged in" },
        },
      },
    },
    "/admin/articlewaitlist": {
      get: {
        tags: ["Admin"],
        summary: "Get waitlist articles",
        security: [{ cookieAuth: [] }],
        responses: {
          200: { description: "OK" },
          400: { description: "Access error" },
          401: { description: "Unauthorized" },
          403: { description: "Forbidden" },
          404: { description: "Not logged in" },
        },
      },
    },
    "/admin/acceptarticle/{id}": {
      post: {
        tags: ["Admin"],
        summary: "Accept article",
        security: [{ cookieAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "OK" },
          400: { description: "Access error" },
          401: { description: "Unauthorized" },
          403: { description: "Forbidden" },
          404: { description: "Not logged in or article not found" },
          500: { description: "Server error" },
        },
      },
    },
    "/category": {
      post: {
        tags: ["Category"],
        summary: "Create category",
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "slug"],
                properties: {
                  name: { type: "string", example: "programming" },
                  slug: { type: "string", example: "programming" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Created" },
          301: { description: "Error" },
          401: { description: "Unauthorized" },
          403: { description: "Forbidden" },
        },
      },
    },
    "/tag": {
      post: {
        tags: ["Tag"],
        summary: "Create tag",
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "slug", "category"],
                properties: {
                  name: { type: "string", example: "nodejs" },
                  slug: { type: "string", example: "nodejs" },
                  category: { type: "string", example: "6750a1b2c3d4e5f607182930" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Created" },
          401: { description: "Unauthorized" },
          403: { description: "Forbidden" },
          404: { description: "Invalid category" },
          500: { description: "Server error" },
        },
      },
    },
    "/article": {
      post: {
        tags: ["Article"],
        summary: "Create article",
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["title", "body"],
                properties: {
                  title: { type: "string", example: "new article" },
                  description: { type: "string", example: "short description" },
                  body: { type: "string", example: "article content" },
                  slug: { type: "string", example: "new-article" },
                  timing: { type: "number", example: 5 },
                  category: { type: "string", example: "6750a1b2c3d4e5f607182930" },
                  tag: {
                    type: "array",
                    items: { type: "string" },
                    example: ["6750a1b2c3d4e5f607182931"],
                  },
                  isDraft: { type: "boolean", example: false },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Created" },
          400: { description: "Missing fields or invalid tag" },
          401: { description: "Unauthorized" },
          403: { description: "Forbidden" },
          404: { description: "Invalid category" },
        },
      },
    },
    "/article/{id}": {
      put: {
        tags: ["Article"],
        summary: "Edit article",
        security: [{ cookieAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["title", "body"],
                properties: {
                  title: { type: "string", example: "updated article" },
                  description: { type: "string", example: "short description" },
                  body: { type: "string", example: "updated article content" },
                  slug: { type: "string", example: "updated-article" },
                  timing: { type: "number", example: 5 },
                  category: { type: "string", example: "6750a1b2c3d4e5f607182930" },
                  tag: {
                    type: "array",
                    items: { type: "string" },
                    example: ["6750a1b2c3d4e5f607182931"],
                  },
                  isDraft: { type: "boolean", example: false },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Updated" },
          400: { description: "Missing fields or invalid tag" },
          401: { description: "Unauthorized" },
          403: { description: "Forbidden" },
          404: { description: "Not logged in or invalid category" },
          500: { description: "Server error" },
        },
      },
    },
  },
};

const swaggerUiOptions = {
  swaggerOptions: {
    withCredentials: true,
  },
};

module.exports = { swaggerSpec, swaggerUiOptions };
