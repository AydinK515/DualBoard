// useFullscreen.ts
import { useState, useEffect, useCallback } from 'react';

// Check if device is mobile (tablets and phones)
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
  const [isMobileFullscreen, setIsMobileFullscreen] = useState(false);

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
    // On mobile devices, ALWAYS use mobile fullscreen (hide header/footer)
    // Never use real fullscreen API on mobile, even if supported
    if (isMobile()) {
      setIsMobileFullscreen(true);
      return;
    }

    // On desktop, use real fullscreen API
    if (!isFullscreenSupported()) {
      console.warn('Fullscreen API not supported on this desktop browser');
      return;
    }

    try {
      const element = document.documentElement;
      await requestFullscreenWithFallback(element);
    } catch (error) {
      console.error('Error entering fullscreen:', error);
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    // Exit mobile fullscreen
    if (isMobileFullscreen) {
      setIsMobileFullscreen(false);
      return;
    }

    // Exit real fullscreen on desktop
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
  }, [isMobileFullscreen]);

  const toggleFullscreen = useCallback(async () => {
    const currentFullscreen = isFullscreen || isMobileFullscreen;
    
    if (currentFullscreen) {
      await exitFullscreen();
    } else {
      await enterFullscreen();
    }
  }, [isFullscreen, isMobileFullscreen, enterFullscreen, exitFullscreen]);

  // Handle native fullscreen changes (desktop only)
  useEffect(() => {
    // Only set up real fullscreen listeners on desktop
    if (isMobile()) return;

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

  // Return combined fullscreen state
  const combinedIsFullscreen = isFullscreen || isMobileFullscreen;

  return {
    isFullscreen: combinedIsFullscreen,
    toggleFullscreen,
    enterFullscreen,
    exitFullscreen,
    isMobileFullscreen, // Expose this for debugging if needed
    isNativeFullscreen: isFullscreen,
  };
};