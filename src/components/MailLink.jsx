import { SITE, mailtoLink, openMail } from "../data/site.js";

/* Email link: opens the mail app on phones and Gmail in a new tab on computers.
   If JavaScript is unavailable it still works as a normal mailto link. */
export default function MailLink({ subject = "", body = "", className, children }) {
  const onClick = (e) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openMail(subject, body);
  };
  return (
    <a className={className} href={mailtoLink(subject, body)} onClick={onClick}>
      {children ?? SITE.email}
    </a>
  );
}