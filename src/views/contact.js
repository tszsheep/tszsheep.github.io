import { PROFILE } from "../content.js";

function icon(paths) {
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function waves() {
  const lines = Array.from({ length: 68 }, (_, i) => {
    const t = i / 67;
    return `<path d="M-50 ${540 + t * 160} C360 ${920 - t * 740} 420 ${-370 + t * 1650} 765 ${340 + t * 270} S1110 ${820 - t * 1200} 1400 ${280 + t * 350}"/>`;
  });
  return `<svg class="contactWaves" aria-hidden="true" viewBox="0 0 1200 900" preserveAspectRatio="none">
    <defs><linearGradient id="sea" gradientUnits="userSpaceOnUse" x1="0" x2="1200">
      <stop stop-color="#8874ff"/><stop offset=".42" stop-color="#597dff"/>
      <stop offset=".72" stop-color="#62f9ed"/><stop offset="1" stop-color="#4295ff"/>
    </linearGradient></defs>
    <g stroke="url(#sea)" fill="none" stroke-width="1">${lines.join("")}</g>
  </svg>`;
}

export function mountContact(container) {
  const { email, linkedin } = PROFILE.contact;
  const arrow = icon('<path d="M5 19 19 5M5 5h14v14"/>');
  const copy = icon('<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>');
  container.innerHTML = `
    <section class="contactPage">
      ${waves()}
      <div class="container contactContent">
        <div class="contactLocation">Hong Kong <time></time></div>
        <h1>Let’s talk<span>.</span></h1>
        <p>Have a role in mind or a question about my work? I’d love to hear from you.</p>
        <div class="contactActions">
          <div class="contactAction">
            <a href="mailto:${email}">
              ${icon('<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>')}
              <span><small>Email</small>${email}</span>
            </a>
            <button type="button" aria-label="Copy email address" title="Copy email address">${copy}</button>
          </div>
          <a class="contactAction" href="https://${linkedin}" target="_blank" rel="noopener noreferrer">
            ${icon('<rect x="2" y="2" width="20" height="20" rx="3"/><path stroke-width="2.5" d="M7 11v6m0-10v.1M11 11v6m0-3a3 3 0 0 1 6 0v3"/>')}
            <span><small>LinkedIn</small>${linkedin}</span>${arrow}
          </a>
          <div role="status"></div>
        </div>
      </div>
    </section>`;

  const page = container.querySelector(".contactPage");
  const clock = page.querySelector("time");
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Hong_Kong", hour: "2-digit", minute: "2-digit"
  });
  const tick = () => { clock.textContent = formatter.format(new Date()); };
  tick();
  const timer = setInterval(tick, 10000);

  const button = page.querySelector("button");
  const status = page.querySelector('[role="status"]');
  let reset;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(email);
      button.innerHTML = icon('<path d="m4 12 5 5L20 6"/>');
      status.textContent = "Email address copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(page.querySelector("a span").lastChild);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Email selected. Use Copy to save it.";
    }
    clearTimeout(reset);
    reset = setTimeout(() => {
      button.innerHTML = copy;
      status.textContent = "";
    }, 3000);
  };

  const wave = page.querySelector(".contactWaves");
  const motion = matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover)");
  page.onpointermove = ({ clientX, clientY }) => {
    if (motion.matches) wave.style.transform = `translate(${(clientX / innerWidth - .5) * 28}px, ${(clientY / innerHeight - .5) * 48}px)`;
  };
  page.onpointerleave = () => { wave.style.transform = ""; };
  return () => {
    clearInterval(timer);
    clearTimeout(reset);
  };
}
