import React from "react";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";
import "../styles/PrivacyPolicy.css";

// Edit these if the business name, contact email or location changes.
const BUSINESS = "Avishkar Kakde";
const SERVICE = "web and app development services";
const EMAIL = "avishkarkakde2004@gmail.com";
const SITE = "avishkar2004.tech";
const COUNTRY = "India";
const UPDATED = "3 December 2026";

const SECTIONS = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          {BUSINESS} ("we", "us", "our") offers {SERVICE}: websites, web apps
          and mobile apps for businesses and individuals. We operate from{" "}
          {COUNTRY} and run this website at {SITE}.
        </p>
        <p>
          This policy explains what personal information we collect when you
          visit our website, contact us, or respond to our ads on Facebook and
          Instagram, and what we do with it.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>We only collect what we need to reply to you and do the work.</p>
        <ul>
          <li>
            <strong>Details you give us.</strong> When you fill in a Facebook
            or Instagram lead form, our website contact form, or message us,
            we may receive your name, email address, phone number, business
            name, city, and a description of the project you have in mind.
          </li>
          <li>
            <strong>Project information.</strong> If you hire us, we may
            receive content, logos, login details for services you ask us to
            set up, and billing details needed for invoicing.
          </li>
          <li>
            <strong>Usage data.</strong> Our website uses privacy-friendly
            analytics (Vercel Analytics and Speed Insights) that record pages
            viewed, device type, browser and approximate country. These tools
            do not use cookies and do not identify you personally.
          </li>
        </ul>
        <p>
          We do not knowingly collect information from children under 18. We
          do not collect sensitive data such as health, religious or financial
          account information.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <ul>
        <li>To reply to your enquiry and send you a quote or proposal.</li>
        <li>To plan, build, deliver and support your website or app.</li>
        <li>To send invoices and keep records the law requires.</li>
        <li>
          To follow up about your enquiry. You can ask us to stop at any time.
        </li>
        <li>To understand which ads and pages work, so we can improve them.</li>
      </ul>
    ),
  },
  {
    id: "facebook-ads",
    title: "Facebook and Instagram ads",
    body: (
      <>
        <p>
          We advertise on Facebook and Instagram, which are run by Meta
          Platforms, Inc. When you submit a lead form in one of our ads, Meta
          shares the details you entered with us. Meta may pre-fill some fields
          from your profile; you can edit them before you submit.
        </p>
        <p>
          Meta decides who sees our ads using its own data and cookies. That
          processing is covered by{" "}
          <a
            href="https://www.facebook.com/privacy/policy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Meta's Privacy Policy
          </a>
          . You can control the ads you see in your Facebook or Instagram ad
          preferences.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>
          <strong>We do not sell or rent your personal information.</strong>{" "}
          We share it only with services we use to run the business, and only
          as much as they need:
        </p>
        <ul>
          <li>Meta, for ads and lead forms.</li>
          <li>Web3Forms, which delivers messages from our contact form.</li>
          <li>Vercel, which hosts this website.</li>
          <li>Email, storage and payment providers we use day to day.</li>
          <li>
            Government or legal authorities, when the law requires it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        If you do not become a client, we delete your enquiry details within
        12 months of our last contact. If you do, we keep project and billing
        records for as long as tax and accounting laws require, then delete
        them. You can ask us to delete your data sooner (see below).
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        We keep your information in password-protected accounts with
        two-factor authentication where available, and we limit access to
        people working on your project. No method of storage or transfer is
        100% secure, but we take reasonable steps to protect your data.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Under India's Digital Personal Data Protection Act, 2023, and similar
          laws where you live, you can ask us to:
        </p>
        <ul>
          <li>Tell you what personal information we hold about you.</li>
          <li>Correct or update it.</li>
          <li>Delete it.</li>
          <li>Stop contacting you or withdraw consent you gave earlier.</li>
        </ul>
        <p>
          Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with your request. We
          reply within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy when our services or the law change. The
        date at the top of this page shows when it last changed.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Questions about this policy or your data? Email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  React.useEffect(() => {
    const previous = document.title;
    document.title = `Privacy Policy — ${BUSINESS}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="App">
      <NavBar />
      <main className="policy">
        <Link className="policy__back" to="/">
          ← back to home
        </Link>
        <header className="policy__header">
          <span className="section-title">/ legal</span>
          <h1 className="policy__title">Privacy Policy</h1>
          <p className="policy__updated">Last updated: {UPDATED}</p>
        </header>

        <nav className="policy__toc" aria-label="On this page">
          <ol>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        {SECTIONS.map((s, i) => (
          <section key={s.id} id={s.id} className="policy__section">
            <h2>
              <span className="policy__num">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.title}
            </h2>
            {s.body}
          </section>
        ))}
      </main>
    </div>
  );
}
