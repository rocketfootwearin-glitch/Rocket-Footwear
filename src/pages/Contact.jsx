import { useState } from "react";
import Icon from "../components/Icons.jsx";
import MailLink from "../components/MailLink.jsx";
import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import { SITE, openMail, openWhatsApp } from "../data/site.js";

const STEPS = ["Choose the model code from the collection", "Share the colours and sizes you need", "Call or message us"];

export default function Contact() {
  usePageMeta(
    "Contact | Rocket Footwear",
    "Contact Mr. Mann Dave at Rocket Footwear, D.S. Enterprise, Banswara, Rajasthan for orders and enquiries."
  );

  const [form, setForm] = useState({ name: "", type: "Customer", model: "", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  /* Same enquiry text for WhatsApp and email. WhatsApp shows *text* in bold. */
  const text = () =>
    [
      "*New enquiry from Rocket Footwear website*",
      `Name: ${form.name.trim()}`,
      `Type: ${form.type}`,
      `Model / colour: ${form.model.trim() || "Not specified"}`,
      form.message.trim() && `Message: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

  const submit = (e) => {
    e.preventDefault();
    openWhatsApp(text());
  };

  const sendMail = () => {
    if (!form.name.trim()) return document.querySelector('.form input[name="name"]')?.focus();
    openMail("Enquiry from website", text());
  };

  return (
    <>
      <PageHead
        title="Contact Us"
        text="For retail, trade enquiries, orders and distributorship, share the model code, colours and sizes you need."
      />

      <section className="sec">
        <div className="wrap cgrid">
          <div className="cinfo">
            <div className="cbox">
              <span className="fi"><Icon name="user" /></span>
              <div>
                <small>Contact person</small>
                <b>{SITE.contactPerson}</b>
              </div>
            </div>
            <div className="cbox">
              <span className="fi"><Icon name="phone" /></span>
              <div>
                <small>Call or WhatsApp</small>
                <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
              </div>
            </div>
            <div className="cbox">
              <span className="fi"><Icon name="mail" /></span>
              <div>
                <small>Email</small>
                <MailLink />
              </div>
            </div>
            <div className="cbox">
              <span className="fi"><Icon name="pin" /></span>
              <div>
                <small>Address</small>
                <b>{SITE.addressLines.join(", ")}</b>
              </div>
            </div>

            <div className="panel steps">
              <h3>How to order</h3>
              <ol>
                {STEPS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          </div>

          <form className="panel form" onSubmit={submit}>
            <h3>Send an enquiry</h3>
            <label>
              Your name
              <input name="name" value={form.name} onChange={update} required />
            </label>
            <label>
              I am a
              <select name="type" value={form.type} onChange={update}>
                <option>Customer</option>
                <option>Retailer</option>
                <option>Distributor</option>
              </select>
            </label>
            <label>
              Model code and colour
              <input name="model" value={form.model} onChange={update} placeholder="For example DS-004, Red" />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} value={form.message} onChange={update} />
            </label>
            <p className="form-note">
              WhatsApp opens with your enquiry ready for {SITE.contactPerson}. Tap Send in WhatsApp to deliver it.
            </p>
            <div className="form-act">
              <button className="btn btn-red" type="submit">
                Send on WhatsApp
              </button>
              <button className="btn btn-line" type="button" onClick={sendMail}>
                Send by email
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}