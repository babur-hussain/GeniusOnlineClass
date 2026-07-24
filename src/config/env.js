export const env = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  CLOUDINARY_CLOUD_NAME: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
  RAZORPAY_KEY: import.meta.env.VITE_RAZORPAY_KEY || '',
  APP_NAME: 'Genius Online Classes',
  IS_PRODUCTION: import.meta.env.PROD,
};
