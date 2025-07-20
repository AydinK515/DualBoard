// useFullscreen.ts
import { useState, useEffect, useCallback } from 'react';

// Check if device is iOS
const isIOS = () => {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
};

// Check if device is mobile
const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// Check if fullscreen API is supported
const isFullscreenSupported = () => {
  return !!(
    document.fullscreenEnabled ||
    (document as any).webkitFullscreenEnabled ||
    (document as any).mozFullScreenEnabled ||
    (document as any).msFullscreenEnabled
  );
};

export const useFullscreen = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSimulatedFullscreen, setIsSimulatedFullscreen] = useState(false);

  const requestFullscreenWithFallback = async (element: HTMLElement) => {
    // Try different fullscreen methods in order of preference
    if (element.requestFullscreen) {
      return await element.requestFullscreen();
    } else if ((element as any).webkitRequestFullscreen) {
      // For Safari, try with ALLOW_KEYBOARD_INPUT
      return await (element as any).webkitRequestFullscreen((Element as any).ALLOW_KEYBOARD_INPUT);
    } else if ((element as any).mozRequestFullScreen) {
      return await (element as any).mozRequestFullScreen();
    } else if ((element as any).msRequestFullscreen) {
      return await (element as any).msRequestFullscreen();
    }
    throw new Error('Fullscreen not supported');
  };

  const enterFullscreen = useCallback(async () => {
    // Only use simulated fullscreen if the API is truly not supported
    if (!isFullscreenSupported()) {
      setIsSimulatedFullscreen(true);
      return;
    }

    try {
      const element = document.documentElement;
      await requestFullscreenWithFallback(element);
    } catch (error) {
      console.error('Error entering fullscreen:', error);
      // On mobile, the error might be due to user gesture requirements
      // Try one more time with a slight delay, then fallback
      setTimeout(() => {
        setIsSimulatedFullscreen(true);
      }, 100);
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    // Exit simulated fullscreen first
    if (isSimulatedFullscreen) {
      setIsSimulatedFullscreen(false);
      return;
    }

    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        await (document as any).webkitExitFullscreen();
      } else if ((document as any).mozCancelFullScreen) {
        await (document as any).mozCancelFullScreen();
      } else if ((document as any).msExitFullscreen) {
        await (document as any).msExitFullscreen();
      }
    } catch (error) {
      console.error('Error exiting fullscreen:', error);
    }
  }, [isSimulatedFullscreen]);

  const toggleFullscreen = useCallback(async () => {
    const currentFullscreen = isFullscreen || isSimulatedFullscreen;
    
    if (currentFullscreen) {
      await exitFullscreen();
    } else {
      await enterFullscreen();
    }
  }, [isFullscreen, isSimulatedFullscreen, enterFullscreen, exitFullscreen]);

  // Handle native fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      const fullscreenElement = 
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).mozFullScreenElement ||
        (document as any).msFullscreenElement;
      
      setIsFullscreen(!!fullscreenElement);
    };

    // Add all vendor-prefixed event listeners
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  // Add viewport meta tag manipulation for mobile
  useEffect(() => {
    if (isSimulatedFullscreen && isMobile()) {
      // Store original viewport
      const originalViewport = document.querySelector('meta[name="viewport"]');
      const originalContent = originalViewport?.getAttribute('content') || '';
      
      // Set viewport for fullscreen experience
      if (originalViewport) {
        originalViewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');
      }
      
      // Prevent scrolling
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      
      // Add fullscreen styles
      document.documentElement.style.height = '100vh';
      document.body.style.height = '100vh';
      
      return () => {
        // Restore original viewport
        if (originalViewport) {
          originalViewport.setAttribute('content', originalContent);
        }
        
        // Restore scrolling
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        document.documentElement.style.height = '';
        document.body.style.height = '';
      };
    }
  }, [isSimulatedFullscreen]);

  // Return combined fullscreen state
  const combinedIsFullscreen = isFullscreen || isSimulatedFullscreen;

  return {
    isFullscreen: combinedIsFullscreen,
    toggleFullscreen,
    enterFullscreen,
    exitFullscreen,
    isSimulatedFullscreen, // Expose this for debugging if needed
    isNativeFullscreen: isFullscreen,
  };
};