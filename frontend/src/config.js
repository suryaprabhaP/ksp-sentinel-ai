/**
 * KSP Sentinel AI — API Configuration
 * 
 * In development: Vite proxy forwards /api and /chat to localhost:5000
 * In production: Set VITE_API_BASE_URL to your Render backend URL
 * 
 * Set this in frontend/.env.production:
 *   VITE_API_BASE_URL=https://ksp-sentinel-ai.onrender.com
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export default API_BASE_URL;
