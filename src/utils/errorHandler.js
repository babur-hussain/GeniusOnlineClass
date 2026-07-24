import toast from 'react-hot-toast';

export const handleApiError = (error) => {
  if (error.response) {
    const status = error.response.status;
    const message = error.response.data?.message || 'Something went wrong on the server.';

    switch (status) {
      case 400:
        toast.error(`Validation Error: ${message}`);
        break;
      case 401:
        // Will be handled by axios interceptor (token refresh / logout)
        toast.error('Session expired or unauthorized. Please log in again.');
        break;
      case 403:
        toast.error('Forbidden: You do not have permission to perform this action.');
        break;
      case 404:
        toast.error('Resource not found.');
        break;
      case 429:
        toast.error('Too many requests. Please try again later.');
        break;
      case 500:
      case 502:
      case 503:
        toast.error('Server error. Our team has been notified.');
        break;
      default:
        toast.error(message);
    }
    return { status, message, data: error.response.data };
  } else if (error.request) {
    // Request made but no response received (Network error)
    if (!navigator.onLine) {
      toast.error('You appear to be offline. Please check your internet connection.');
    } else {
      toast.error('Network Error: Unable to reach the server.');
    }
    return { status: 0, message: 'Network Error' };
  } else {
    // Something happened in setting up the request
    toast.error(`An unexpected error occurred: ${error.message}`);
    return { status: 0, message: error.message };
  }
};
