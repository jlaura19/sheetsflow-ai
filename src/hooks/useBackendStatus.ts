import { useEffect, useState } from 'react';

export const useBackendStatus = () => {
  const [isBackendAvailable, setIsBackendAvailable] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkBackend = async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      try {
        const response = await fetch('http://localhost:5000/health', {
          method: 'GET',
          signal: controller.signal,
        });
        clearTimeout(timeoutId);
        setIsBackendAvailable(response.ok);
      } catch {
        setIsBackendAvailable(false);
      } finally {
        clearTimeout(timeoutId);
        setIsChecking(false);
      }
    };

    checkBackend();
    const interval = setInterval(checkBackend, 5000); // Check every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return { isBackendAvailable, isChecking };
};
