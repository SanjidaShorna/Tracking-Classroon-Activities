export default () => ({
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5433', 10),
    username: process.env.DB_USERNAME || 'classtrack_user',
    password: process.env.DB_PASSWORD || 'classtrack_password',
    database: process.env.DB_DATABASE || 'classtrack_db',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production',
    expiration: process.env.JWT_EXPIRATION || '7d',
  },
});