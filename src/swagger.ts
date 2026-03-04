import path from "path";
import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "User CRUD API",
      version: "1.0.0",
      description: "Simple in-memory CRUD API for users",
    },
    servers: [
      {
        url: `http://localhost:${Number(process.env.PORT) || 3000}`,
      },
    ],
  },
  apis: [path.join(__dirname, "./routes/*.{ts,js}")],
};

export const swaggerSpec = swaggerJSDoc(swaggerOptions);
