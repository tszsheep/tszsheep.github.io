import { PROFILE } from "../content.js";

export function mountContact(container) {
  document.body.classList.add("themeContact");
  const { email, linkedin } = PROFILE.contact;
  container.innerHTML = `
    <section class="contactPage">
      <div class="container contactWrap">
        <h1 class="hsH2">Contact</h1>
        <div class="contactPanel contactPanelGrid">
          <div class="contactRow">
            <span class="contactKey">Email</span>
            <span class="contactVal"><a href="mailto:${email}">${email}</a></span>
          </div>
          <div class="contactRow">
            <span class="contactKey">LinkedIn</span>
            <span class="contactVal"><a href="https://${linkedin}" target="_blank" rel="noopener noreferrer">${linkedin}</a></span>
          </div>
        </div>
      </div>
    </section>
  `;
  return () => document.body.classList.remove("themeContact");
}
