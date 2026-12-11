import PageHero from "@/components/PageHero";
import { contact } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How APEX REVENUE SOLUTIONS collects, uses and protects information through this website and our business communications, and how to opt out.",
  path: "/privacy",
});

const UPDATED = "December 11, 2026";

export default function PrivacyPage() {
  const mail = <a href={`mailto:${contact.email}`}>{contact.email}</a>;
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy." crumb="Privacy Policy" />
      <section className="section">
        <div className="container">
          <div className="prose">
            <p className="prose__meta">Last updated: {UPDATED}</p>

            <p>
              This policy explains how APEX REVENUE SOLUTIONS (“APEX”, “we”) collects and uses information through
              apexrevsolutions.com and our business communications.
            </p>

            <h2>Information we collect</h2>
            <p>
              When you request a consultation or contact us, we collect the details you provide, such as your name, email,
              phone number, practice and message. Our hosting provider also records basic technical information, such as
              IP address and browser type, to run and secure the website. We do not use advertising or tracking cookies.
              The map on our contact page is provided by Google Maps, which may set its own cookies under Google’s privacy
              policy.
            </p>

            <h2>How we use it</h2>
            <p>
              We use this information to respond to you, provide our services, protect the website and meet legal
              obligations. We do not sell personal information. We share it only with service providers that help us run
              our website and email, or when required by law.
            </p>

            <h2>How long we keep it and how we protect it</h2>
            <p>
              We keep inquiry information only as long as we need it to respond to you and for our business records. We
              protect it with encrypted connections and limit access to the people who need it.
            </p>

            <h2>Protected health information</h2>
            <p>
              Please do not send patient information through this website. Health information we handle for clients is
              governed by a Business Associate Agreement and HIPAA, not by this policy.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask us to access, correct or delete your information at any time by writing to {mail}. We may
              update this policy from time to time; the date above shows the latest version.
            </p>

            <h2>Contact us</h2>
            <p>
              APEX REVENUE SOLUTIONS<br />
              {contact.address}<br />
              Email: {mail}<br />
              Phone: <a href={contact.phoneHref}>{contact.phone}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
