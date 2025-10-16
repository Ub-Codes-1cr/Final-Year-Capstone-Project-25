import axiosFetch from './axiosFetch';

export { axiosFetch };
export { default as countriesFlags } from './countriesFlags';
export { default as getCountryFlag } from './getCountryFlag';

// Helper function to get image URL for display
export const getImageUrl = (image) => {
  if (!image) return "";
  
  // If it's a File object, create a local URL for preview
  if (image instanceof File) {
    return URL.createObjectURL(image);
  }
  
  // Always use the backend server URL
  const serverUrl = 'http://localhost:8080';
  
  // Remove any leading double slashes and ensure proper path structure
  const cleanPath = image.replace(/^\/+/, '').replace(/\\/g, '/');
  
  // If the path is already a full URL, return it
  if (cleanPath.startsWith('http')) {
    return cleanPath;
  }
  
  // For paths that include 'uploads'
  if (cleanPath.includes('uploads/')) {
    return `${serverUrl}/${cleanPath}`;
  }
  
  // For any other case, assume it's in the uploads directory
  return `${serverUrl}/uploads/${cleanPath}`;
};

// Helper function to handle form data creation
export const createFormData = (data) => {
  const formData = new FormData();
  
  Object.entries(data).forEach(([key, value]) => {
    // Handle arrays (like images)
    if (Array.isArray(value)) {
      if (value.every(item => item instanceof File)) {
        // If array contains files
        value.forEach(file => formData.append(key, file));
      } else {
        // If array contains other data
        formData.append(key, JSON.stringify(value));
      }
    }
    // Handle single file
    else if (value instanceof File) {
      formData.append(key, value);
    }
    // Handle null/undefined
    else if (value != null) {
      formData.append(key, value);
    }
  });
  
  return formData;
};

export const generateImageURL = async (file) => {
  if (!file) {
    throw new Error('No file provided');
  }

  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axiosFetch.post('/users/upload-image', formData);
    
    if (!response.data) {
      throw new Error('No response data received');
    }
    
    // Handle the response based on your server's response format
    const imageUrl = response.data.url || response.data.path || response.data;
    
    // Construct the full URL using the server's uploads directory
    const fullUrl = imageUrl.startsWith('http') 
      ? imageUrl 
      : `http://localhost:8080${imageUrl}`; // The server already includes /uploads in the path
    
    return {
      url: fullUrl
    };
  } catch (error) {
    // Only log detailed errors in development mode
    if (process.env.NODE_ENV === 'development') {
      console.error('Upload failed:', {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        error: {
          status: error.response?.status,
          message: error.response?.data?.message || error.message
        }
      });
    }

    // Throw a user-friendly error
    if (error.response?.status === 404) {
      throw new Error('Upload service is not available. Please try again later.');
    } else if (error.response?.status === 413) {
      throw new Error('File is too large. Please choose a smaller file.');
    } else if (error.response?.status === 415) {
      throw new Error('Invalid file type. Please choose an image file (jpg, png, etc).');
    }
    throw error;
  }
};