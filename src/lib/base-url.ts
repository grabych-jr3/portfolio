const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const BASE_URL = host ? `https://${host}` : 'http://localhost:3000';
