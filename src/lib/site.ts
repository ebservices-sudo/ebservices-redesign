// Single source for contact details and WhatsApp links.

export const SOCIAL = {
  instagram: "https://www.instagram.com/ebservicesks/",
  facebook: "https://www.facebook.com/profile.php?id=61595662852645",
} as const;

export const EMAIL = "ebserviceks@gmail.com";
export const PHONE = "+383 45 181 836";
const WA_NUMBER = "38345181836";

export const MESSAGES = {
  hello: "Hi EB Services, I'd like to know more about your services.",
  helloSq: "Përshëndetje EB Services, dëshiroj më shumë informacion për shërbimet tuaja.",
  demo: "Hi EB Services! I'd like to book a free 15-minute chatbot demo.",
  demoSq: "Përshëndetje EB Services! Dëshiroj të rezervoj një demo falas 15-minutëshe të chatbot-it.",
} as const;

export function waLink(text: string = MESSAGES.hello) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

// Email links: a bare mailto: does nothing on desktops without a mail app,
// so on desktop we open Gmail's web compose in a new tab instead.
export const EMAIL_SUBJECT = "Inquiry from ebservicesks.com";
export const mailtoLink = `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
export const gmailComposeLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(EMAIL_SUBJECT)}`;

function isMobileDevice() {
  if (typeof navigator === "undefined") return false;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

export function openEmail(e: { preventDefault: () => void }) {
  if (isMobileDevice()) return; // let mailto: open the phone's mail app
  e.preventDefault();
  window.open(gmailComposeLink, "_blank", "noopener,noreferrer");
}
