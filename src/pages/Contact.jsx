import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Reveal from "../components/Reveal";
import { faqs, site } from "../site";
import { pageMeta } from "../data/meta";
import { contactSchema } from "../data/schema";
import { usePageMeta } from "../hooks/usePageMeta";

const topics = [
  {
    id: "project",
    label: "A project",
    text: "Hi Adeoluwa, I'd like to talk about a product. Here is what we are building: ",
  },
  {
    id: "graphics",
    label: "Graphic design",
    text: "Hi Adeoluwa, I need graphic design work done. Here is the event or brand and what it needs: ",
  },
  {
    id: "motion",
    label: "Motion",
    text: "Hi Adeoluwa, I'd like some motion work: a product animation, motion graphics or a launch video. Here is what it is for: ",
  },
  {
    id: "freelance",
    label: "Freelance",
    text: "Hi Adeoluwa, are you open to a freelance engagement? The scope is: ",
  },
  {
    id: "role",
    label: "Full-time role",
    text: "Hi Adeoluwa, we are hiring a product designer. Here is the team and the work: ",
  },
  {
    id: "hello",
    label: "Just saying hi",
    text: "Hi Adeoluwa, ",
  },
];

export default function Contact() {
  usePageMeta(pageMeta.contact.title, pageMeta.contact.description, {
    schema: contactSchema(pageMeta.contact),
  });

  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState(topics[0].text);
  const [params] = useSearchParams();

  // Links from the Graphics and Motion tabs arrive with ?topic= so the composer
  // opens on the right reason. Applied after mount: the prerendered page always
  // starts on the first topic, and changing it during hydration would not match.
  const requested = params.get("topic");
  useEffect(() => {
    const match = topics.find((item) => item.id === requested);
    if (match) {
      setTopic(match);
      setMessage(match.text);
    }
  }, [requested]);

  const whatsappHref = useMemo(() => {
    const digits = (site.whatsapp || "").replace(/\D/g, "");
    if (!digits) return null;
    return `https://wa.me/${digits}?text=${encodeURIComponent(message.trim())}`;
  }, [message]);

  const mailHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Portfolio enquiry: ${topic.label}`
  )}&body=${encodeURIComponent(message.trim())}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const chooseTopic = (next) => {
    setTopic(next);
    setMessage(next.text);
  };

  const channel = whatsappHref ? "WhatsApp" : "Email";

  return (
    <>
      <header className="wrap head">
        <p className="crumb">
          <span className="dot" aria-hidden="true" />
          {`  ${site.availability}`}
        </p>
        <h1 className="h1 h1--xl">Let&apos;s build something together.</h1>
        <p className="lede">
          Have a product in mind, a problem worth solving, or a role to fill? Tell me about it. I
          read everything, and I like a good brief.
        </p>
        <div className="mail-row">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <button type="button" className="btn btn--ghost" onClick={copyEmail}>
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
      </header>

      <section className="wrap section section--tight contact">
        <Reveal>
          <div className="composer" aria-label="Message composer">
            <div className="composer__head">
              <img
                className="composer__avatar"
                src="/assets/portrait-700.webp"
                alt=""
                width="40"
                height="40"
              />
              <div>
                <p className="composer__name">{site.name}</p>
                <p className="composer__meta">Usually replies within a couple of hours</p>
              </div>
              <span className="composer__channel">{channel}</span>
            </div>

            <div className="composer__body">
              <p className="bubble">Hey, thanks for stopping by. What brings you here?</p>
              <div className="composer__chips" role="group" aria-label="Reason for your message">
                {topics.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="filter"
                    aria-pressed={topic.id === item.id}
                    onClick={() => chooseTopic(item)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              {message.trim() !== topic.text.trim() && (
                <p className="bubble bubble--out">{message}</p>
              )}
            </div>

            <div className="composer__input-row">
              <label className="sr-only" htmlFor="chat-message">
                Your message
              </label>
              <textarea
                id="chat-message"
                className="composer__input"
                value={message}
                rows={2}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Write your first line"
              />
              <a className="btn" href={whatsappHref || mailHref}>
                {channel}
                <span className="btn__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
            <p className="composer__hint">
              {`Opens ${whatsappHref ? "WhatsApp" : "your mail app"} with your message already written.`}
            </p>
          </div>
        </Reveal>

        <aside>
          <dl className="facts" style={{ marginTop: 0, gridTemplateColumns: "minmax(0, 1fr)" }}>
            <div>
              <dt>Availability</dt>
              <dd>{site.availabilityNote}</dd>
            </div>
            <div>
              <dt>Response</dt>
              <dd>Usually within a couple of hours.</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{`${site.location}, working with teams anywhere (WAT, UTC+1).`}</dd>
            </div>
            <div>
              <dt>Elsewhere</dt>
              <dd className="chips" style={{ marginTop: 6 }}>
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    className="chip"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: "none" }}
                  >
                    {social.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">FAQ</p>
          <h2 className="h2">Questions people ask first</h2>
          <div className="qa">
            {faqs.map((item, i) => (
              <details key={item.q} open={i === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
