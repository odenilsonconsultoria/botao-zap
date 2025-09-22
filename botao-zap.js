(function () {
  const script = document.currentScript;
  const urlParams = new URLSearchParams(script.src.split("?")[1]);

  const phone = urlParams.get("phone") || "5562981044851";
  const text = urlParams.get("text") || "Olá, quero mais informações.";
  const label = urlParams.get("label") || "Falar no WhatsApp";
  const position = urlParams.get("position") || "right";

  const btn = document.createElement("a");
  btn.href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  btn.target = "_blank";
  btn.rel = "noopener noreferrer";
  btn.innerText = label;

  btn.style.position = "fixed";
  btn.style.bottom = "20px";
  btn.style[position] = "20px";
  btn.style.background = "#25D366";
  btn.style.color = "#fff";
  btn.style.padding = "12px 16px";
  btn.style.borderRadius = "48px";
  btn.style.fontFamily = "Arial, sans-serif";
  btn.style.fontWeight = "600";
  btn.style.textDecoration = "none";
  btn.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
  btn.style.zIndex = "9999";
  btn.style.transition = "all 0.2s ease-in-out";

  btn.onmouseover = () => (btn.style.transform = "translateY(-3px)");
  btn.onmouseout = () => (btn.style.transform = "translateY(0)");

  document.body.appendChild(btn);
})();
