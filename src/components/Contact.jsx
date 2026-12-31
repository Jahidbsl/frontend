"use client";
import Link from "next/link";
import { useState } from "react";

const PHONE = "8801755796021";
const EMAIL = "suraeaeasminsahazadibsl@gmail.com";
const FIVERR = "https://www.fiverr.com/kaziaklima";

const whatsappLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const emailLink = (text) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent("Design project")}&body=${encodeURIComponent(text)}`;

const hello = "Hi Sahazadi, I would like to talk about a design project.";

export default function Contact() {
  const [status, setStatus] = useState("");

  function send(e) {
    e.preventDefault();
    const d = new FormData(e.target);
    const text = `Name: ${d.get("name")}\nDeadline: ${d.get("deadline") || "Not set"}\nProject: ${d.get("brief")}`;

    if (e.nativeEvent.submitter?.value === "email") {
      window.location.href = emailLink(text);
      setStatus(`Opening your email app. If nothing opens, write to ${EMAIL}.`);
    } else {
      window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
      setStatus("Opening WhatsApp. Press send there to deliver your message.");
    }
  }

  return (
    <section id="contact" className="section split">
      <div>
        <h2 className="font-extrabold!">Let’s work together</h2>
        <p>Send your deliverables, dimensions and deadline on WhatsApp, email or Fiverr.</p>

        <div className="mt-6 flex flex-wrap gap-4">
          <a className="btn" style={{ background: "#128C4A", borderColor: "#128C4A", boxShadow: "0 5px 0 #0b5c30" }} href={whatsappLink(hello)} target="_blank" rel="noreferrer">
            WhatsApp me
          </a>
          <a className="btn" href={emailLink(hello)}>Email me</a>
          <a className="btn ghost" href={FIVERR} target="_blank" rel="noreferrer">Message on Fiverr</a>
        </div>

        <p className="mt-6">
          WhatsApp:{" "}
          <a href="https://wa.me/8801755796021" target="_blank" rel="noopener noreferrer" className="underline">
            +880 1755-796021
          </a>
          <br />
          Email:{" "}
          <a href={`mailto:${EMAIL}`} className="break-all underline">
            {EMAIL}
          </a>
          <br />
          Fiverr:{" "}
          <a href="https://www.fiverr.com/kaziaklima" target="_blank" rel="noopener noreferrer" className="break-all underline">
            fiverr.com/kaziaklima
          </a>
        </p>
      </div>

      <form onSubmit={send}>
        <label>Your name<input name="name" required /></label>
        <label>Deadline<input name="deadline" type="date" /></label>
        <label>What do you need?<textarea name="brief" rows="4" required /></label>
        <div className="flex flex-wrap gap-4">
          <button className="btn" value="whatsapp">Send on WhatsApp</button>
          <button className="btn ghost" value="email">Send by email</button>
        </div>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}