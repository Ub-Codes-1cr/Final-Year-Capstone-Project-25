// This file provides a polyfill for the buffer module in the browser
// It's imported in main.jsx to ensure it's available before any other code runs

// Check if we're in a browser environment
if (typeof window !== 'undefined') {
  // Create a global buffer object if it doesn't exist
  if (!window.Buffer) {
    window.Buffer = {
      // Add a minimal implementation to prevent errors
      from: function() { return []; },
      isBuffer: function() { return false; },
      // Add other methods as needed
    };
  }
} 