// hooks/useWindowSize.ts - Versión de prueba
import { useState, useEffect } from 'react';

export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    console.log("✅ Hook inicializado. Tamaño inicial:", window.innerWidth, "x", window.innerHeight);
    
    const handleResize = () => {
      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;
      console.log("🔄 Resize event - Nuevo tamaño:", newWidth, "x", newHeight);
      
      setWindowSize({
        width: newWidth,
        height: newHeight
      });
    };

    // Agregar el event listener
    window.addEventListener('resize', handleResize);
    console.log("📢 Event listener agregado");

    return () => {
      window.removeEventListener('resize', handleResize);
      console.log("🗑️ Event listener removido");
    };
  }, []);

  console.log("📊 Hook retornando:", windowSize);
  return windowSize;
};