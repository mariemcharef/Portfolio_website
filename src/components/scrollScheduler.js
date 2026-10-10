const subscribers = new Set();
let frame = 0;
let listening = false;

function flush() {
  frame = 0;
  subscribers.forEach((subscriber) => subscriber());
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(flush);
}

function start() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
}

function stop() {
  if (!listening || subscribers.size) return;
  listening = false;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}

export function subscribeScroll(subscriber) {
  subscribers.add(subscriber);
  start();
  return () => {
    subscribers.delete(subscriber);
    stop();
  };
}
