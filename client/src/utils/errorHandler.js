// Suppress specific console warnings
export const suppressConsoleWarnings = () => {
  // Store the original console methods
  const originalConsoleError = console.error;
  const originalConsoleWarn = console.warn;
  
  // Override console.error
  console.error = (...args) => {
    // Check if the error message contains any of the strings we want to suppress
    const errorMessage = args.join(' ');
    if (
      errorMessage.includes('Module "buffer" has been externalized') ||
      errorMessage.includes('Phantom was registered as a Standard Wallet') ||
      errorMessage.includes('StreamMiddleware - Unknown response id')
    ) {
      return; // Suppress this specific error
    }
    
    // Otherwise, use the original console.error
    originalConsoleError.apply(console, args);
  };
  
  // Override console.warn
  console.warn = (...args) => {
    // Check if the warning message contains any of the strings we want to suppress
    const warningMessage = args.join(' ');
    if (
      warningMessage.includes('Module "buffer" has been externalized') ||
      warningMessage.includes('Phantom was registered as a Standard Wallet') ||
      warningMessage.includes('StreamMiddleware - Unknown response id')
    ) {
      return; // Suppress this specific warning
    }
    
    // Otherwise, use the original console.warn
    originalConsoleWarn.apply(console, args);
  };
}; 