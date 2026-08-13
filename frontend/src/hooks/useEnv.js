import { useEffect, useState } from 'react';

// Custom hook to safely access environment variables
const useEnv = () => {
  const [envVars, setEnvVars] = useState({});

  useEffect(() => {
    // Load all VITE_ prefixed environment variables
    const vars = {};
    for (const key in import.meta.env) {
      if (key.startsWith('VITE_')) {
        // Remove VITE_ prefix for cleaner API
        const cleanKey = key.substring(5);
        vars[cleanKey] = import.meta.env[key];
      }
    }
    setEnvVars(vars);
  }, []);

  return envVars;
};

export default useEnv;