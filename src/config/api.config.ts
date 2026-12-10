import { registerAs } from '@nestjs/config';

export default registerAs('api', () => ({
  baseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:8080',
}));