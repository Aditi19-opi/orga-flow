import React, { useEffect, useRef, useState } from "react";

/**
 * Lightweight scroll-triggered reveal wrapper using IntersectionObserver.
 * Respects `prefers-reduced-motion` via CSS rules in index.css.
 */
const Reveal = ({
  children,
  className = "",
  delay = 0,
  variant = "up",
  tag = "div",
}) => {
  const TagComponent = tag;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const variantClass =
    variant === "left"
      ? "reveal-left"
      : variant === "right"
        ? "reveal-right"
        : variant === "scale"
          ? "reveal-scale"
          : "";

  return (
    <TagComponent
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-base ${variantClass} ${isVisible ? "reveal-visible" : ""} ${className}`}
    >
      {children}
    </TagComponent>
  );
};

export default Reveal;
