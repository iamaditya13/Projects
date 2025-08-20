import { useEffect, useState } from "react";

const Toast = ({ message, type = "info", onClose, duration = 2000 }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Slide in on mount
    const inTimer = setTimeout(() => setVisible(true), 0);
    // Start slide out after duration
    const outTimer = setTimeout(() => setVisible(false), duration);
    // Unmount after the CSS transition completes (300ms)
    const removeTimer = setTimeout(onClose, duration + 300);

    return () => {
      clearTimeout(inTimer);
      clearTimeout(outTimer);
      clearTimeout(removeTimer);
    };
  }, [duration, onClose]);

  return (
    <div
      className={`toast ${visible ? "show" : ""} ${
        type === "success"
          ? "toast--success"
          : type === "error"
          ? "toast--error"
          : "toast--info"
      }`}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
};

export default Toast;
