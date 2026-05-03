import { useEffect } from "react";

export default function TuqlasChatbot() {
  useEffect(() => {
    const el = document.createElement("script");

    el.src = "https://www.tuqlas.com/chatbot.js";
    el.setAttribute("data-key", "tq_live_570b159145d7dc4d30a96b8aa5a01a08a4b38f15");
    el.setAttribute("data-api", "https://www.tuqlas.com");
    el.defer = true;

    document.body.appendChild(el);

    return () => {
      el.remove();
    };
  }, []);

  return null;
}