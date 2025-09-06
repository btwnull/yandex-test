export const createMarquee = () => {
  const initMarquee = (marqueeId) => {
    const marquee = document.getElementById(marqueeId);
    if (!marquee) return null;

    const text = marquee.querySelector("span");
    if (!text) return null;

    const clone = text.cloneNode(true);
    marquee.appendChild(clone);

    const scrollAmount = 1;
    const speed = 6;

    const move = () => {
      if (marquee.scrollLeft >= text.offsetWidth) {
        marquee.scrollLeft -= text.offsetWidth;
      } else {
        marquee.scrollLeft += scrollAmount;
      }
    };

    return setInterval(move, speed);
  };

  initMarquee("marquee");
  initMarquee("marquee2");
};
