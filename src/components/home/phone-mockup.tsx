function MockupIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    share: "M8 12 16 6m-8 6 8 6M16 6v4m0-4h-4m4 12v-4m0 4h-4",
    sun: "M12 3v2m0 14v2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42M3 12h2m14 0h2M5.64 18.36l1.42-1.42m9.88-9.88 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
    facebook: "M14 8h2V5.5h-2c-2.2 0-3.5 1.3-3.5 3.7V11H8v2.5h2.5V19H13v-5.5h2.3L16 11H13V9.5c0-1 .3-1.5 1-1.5Z",
    instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-.5h.01",
    linkedin: "M6 9v9M6 6.5v.01M10 18v-5a4 4 0 0 1 8 0v5m-8-5V9",
    tiktok: "M14 4v9.5a3.5 3.5 0 1 1-3-3.46M14 4c.5 2 1.8 3.2 4 3.5",
    website: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2 2.2 3 5.2 3 9s-1 6.8-3 9c-2-2.2-3-5.2-3-9s1-6.8 3-9Z",
    whatsapp: "M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Zm-5 2.5c-.3 0-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.7.8c-.2.2-.4.2-.7.1-1.9-.9-3.1-2.5-3.2-2.7-.2-.3 0-.5.1-.6l.4-.5c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.9-.5 2.9 1 2.2 2.7 3.9 4.9 4.9 1.3.6 2.2.7 2.9.4.4-.2.8-.6 1-1 .1-.3.1-.6-.1-.7Z",
    download: "M12 3v11m0 0 4-4m-4 4-4-4M5 19h14",
    send: "m21 3-7.5 18-3.5-7-7-3.5L21 3Zm0 0-11 11",
    qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z",
    phone: "M6 3h3l1.2 4-2 1.3a14 14 0 0 0 7.5 7.5l1.3-2 4 1.2v3c0 1.1-.9 2-2 2C11.2 20 4 12.8 4 4.9 4 3.9 4.9 3 6 3Z",
    message: "M4 5h16v11H8l-4 4V5Zm4 5h.01M12 10h.01M16 10h.01",
    mail: "M4 5h16v14H4zM4 6l8 6 8-6",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        d={paths[name]}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const socialIcons = [
  "facebook",
  "instagram",
  "linkedin",
  "tiktok",
  "website",
  "whatsapp",
];

export function PhoneMockup({ caption }: { caption: string }) {
  return (
    <div className="phone-mockup-column relative flex min-w-0 flex-col items-center lg:w-full">
      <div aria-hidden="true" className="phone-mockup-glow" />

      <div className="phone-mockup" aria-hidden="true">
        <div className="phone-side-button phone-side-button-top" />
        <div className="phone-side-button phone-side-button-bottom" />

        <div className="phone-screen">
          <div className="phone-dynamic-island" />

          <div className="phone-screen-toolbar">
            <span className="phone-icon-control">
              <MockupIcon name="share" />
            </span>
            <span className="phone-icon-control">
              <MockupIcon name="sun" />
            </span>
          </div>

          <div className="phone-screen-viewport">
            <div className="phone-screen-content">
              <div className="phone-avatar">JD</div>
              <div className="phone-profile-name">Juan Dela Cruz</div>
              <div className="phone-profile-title">Owner, Sample Café</div>

              <div className="phone-social-row">
                {socialIcons.map((icon) => (
                  <span key={icon} className="phone-round-control">
                    <MockupIcon name={icon} />
                  </span>
                ))}
              </div>

              <div className="phone-action-grid">
                <span className="phone-action phone-action-filled">
                  <MockupIcon name="download" />
                  Save Contact
                </span>
                <span className="phone-action phone-action-outline">
                  <MockupIcon name="send" />
                  Exchange Contact
                </span>
              </div>

              <span className="phone-action phone-action-outline phone-action-full">
                <MockupIcon name="qr" />
                Send Payment
              </span>

              <section className="phone-profile-section">
                <div className="phone-section-title">Contact Me</div>
                <div className="phone-contact-grid">
                  <span className="phone-action phone-action-outline">
                    <MockupIcon name="phone" />
                    Call
                  </span>
                  <span className="phone-action phone-action-outline">
                    <MockupIcon name="message" />
                    SMS
                  </span>
                  <span className="phone-action phone-action-outline">
                    <MockupIcon name="mail" />
                    Email
                  </span>
                </div>
              </section>

              <section className="phone-profile-section">
                <div className="phone-section-title">About Me</div>
                <p className="phone-about-copy">
                  Helping local businesses build warmer customer connections.
                </p>
              </section>

              <section className="phone-profile-section">
                <div className="phone-section-title">Skills</div>
                <div className="phone-skill-row">
                  <span>Customer Experience</span>
                  <span className="phone-level">Expert</span>
                </div>
                <div className="phone-skill-row">
                  <span>Digital Branding</span>
                  <span className="phone-level">Intermediate</span>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs leading-6 text-[var(--muted)]">
        {caption}
      </p>
    </div>
  );
}
