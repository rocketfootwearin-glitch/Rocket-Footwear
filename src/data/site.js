/* Business details used across the site. Change the phone number here only. */
export const SITE = {
  brand: "Rocket Footwear",
  company: "D.S. Enterprise",
  whatsapp: "919950525995",
  phoneDisplay: "+91 99505 25995",
  phoneTel: "+919950525995",
  contactPerson: "Mr. Mann Dave",
  email: "rocketfootwear.in@gmail.com",
  addressLines: ["D.S. Enterprise", "Opposite Police Line, RICO Road Number 3, Thakariya", "Banswara, Rajasthan, India"],
  addressShort: "Thakariya, Banswara, Rajasthan",
  udyam: "UDYAM-RJ-03-0043627",
};

export const waLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/* Opens a WhatsApp chat with the business number and the message ready to send.
   Phones: opens the WhatsApp / WhatsApp Business app. Computers: WhatsApp Web or the desktop app. */
export const openWhatsApp = (text) => {
  const url = waLink(text);
  if (typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) {
    window.location.href = url;
  } else {
    window.open(url, "_blank", "noopener");
  }
};

/* Builds a path to a file in /public that also works if the site is hosted in a sub-folder. */
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

/* ---- Email helpers ----
   Phones: open the installed mail app (mailto). Computers: open Gmail compose in a new tab. */
export const isMobileDevice = () =>
  typeof navigator !== "undefined" &&
  (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1));

export const mailtoLink = (subject = "", body = "") => {
  const q = [];
  if (subject) q.push(`subject=${encodeURIComponent(subject)}`);
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${SITE.email}${q.length ? `?${q.join("&")}` : ""}`;
};

export const gmailLink = (subject = "", body = "") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const openMail = (subject = "", body = "") => {
  if (isMobileDevice()) window.location.href = mailtoLink(subject, body);
  else window.open(gmailLink(subject, body), "_blank", "noopener");
};