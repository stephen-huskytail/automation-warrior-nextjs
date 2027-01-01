import Image from "next/image";
import Link from "next/link";
import CurrentYear from "@/components/CurrentYear";

const PHONE = "702-276-6921";
const PHONE_TEL = "tel:7022766921";
const BOOK_URL = "/book-a-call";

const columns: { heading: string; links: { label: string; href: string }[] }[] =
  [
    {
      heading: "Work with Stephen",
      links: [
        { label: "AI Consulting", href: "/ai-consulting" },
        { label: "Implementation & Training", href: "/ai-implementation" },
        { label: "How it starts", href: "/#how-it-starts" },
        { label: "Book an AI Strategy Call", href: BOOK_URL },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About Stephen", href: "/about" },
        { label: "Results", href: "/#results" },
        { label: "Blog", href: "/blog" },
        { label: "AI Agent Teams", href: "/agent-teams" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms", href: "/terms" },
      ],
    },
  ];

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="padding-global">
        <div className="inner-container">
          <div className="footer-inner">
            <div className="footer-block1">
              <Image
                src="/images/bgBlack_1-removebg-preview-1.png"
                alt="Automation Warrior"
                width={200}
                height={50}
                className="footer-logo"
                style={{ objectFit: "contain" }}
              />
              <a
                href={PHONE_TEL}
                className="footer-menu-link"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  marginTop: "12px",
                  fontSize: "14px",
                }}
              >
                📞 {PHONE}
              </a>
            </div>
            <div className="footer-block2">
              <div className="footer-column1">
                <div className="footer-column1-content-box">
                  <h2 className="footer-heading">
                    Make AI work for your business.
                  </h2>
                  <p className="footer-text footer-text-width">
                    Discuss your business priorities, where AI could help, and
                    the right next step with Stephen in a free, 30-minute
                    strategy call.
                  </p>
                </div>
                <a href={BOOK_URL} className="primary-button">
                  Book an AI Strategy Call
                </a>
              </div>
              <div className="footer-column2">
                {columns.map((col) => (
                  <div className="foomenu-box" key={col.heading}>
                    <h2 className="footer-heading small-heading-footer">
                      {col.heading}
                    </h2>
                    <ul className="footer-menu-ul">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} className="footer-menu-link">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="footer-bottom">
              <p className="footer-text footer-bottom-text">
                © <CurrentYear initial={new Date().getFullYear()} /> Automation Warrior · Las Vegas, NV
                · AI consulting and implementation for 7–9
                figure businesses.
              </p>
              <p className="footer-text footer-bottom-text">
                A DBA of HuskyTail Digital Marketing, LLC
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
