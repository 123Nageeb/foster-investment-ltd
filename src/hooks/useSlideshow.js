// src/hooks/useSlideshow.js
import { useState, useEffect } from 'react';

const useSlideshow = (slides, interval = 7000) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [slides.length, interval]);

  return currentSlide;
};

export default useSlideshow;