import PageHero from "@/components/PageHero";
import { contact } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How APEX REVENUE SOLUTIONS collects, uses and protects information through this website and our business communications, and how to opt out.",
  path: "/privacy",
});

const UPDATED = "December 9, 2026";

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
              APEX REVENUE SOLUTIONS (“APEX”, “we”, “us”) provides medical billing and revenue cycle services to medical
              practices. This policy explains what information we collect through apexrevsolutions.com and through our
              business communications, how we use it, and the choices you have. It does not cover protected health
              information we handle for clients, which is described below.
            </p>

            <h2>Information we collect</h2>
            <p><strong>Information you give us.</strong> When you request a consultation or contact us, we collect what you
              enter or send: your name, email address, organization, phone number, practice size, specialty, the service
              you are interested in and your message. We also keep the emails and call notes from our conversations with
              you.</p>
            <p><strong>Business contact information.</strong> To introduce our services, we may collect business contact
              details that medical practices publish themselves, such as a practice’s name, specialty, location, main phone
              number and general email address, from the practice’s own website and public professional directories. We
              use this information only to contact the practice about our services.</p>
            <p><strong>Information collected automatically.</strong> Like most websites, our hosting provider records basic
              technical information when pages are requested, such as IP address, browser type, the page requested and the
              time. We use it to operate and secure the website. We do not use advertising trackers, analytics cookies or
              cross-site tracking. Your browser remembers, for the current visit only, whether you closed our services
              pop-up; this stays on your device.</p>

            <h2>How we use information</h2>
            <ul>
              <li>To respond to your inquiry and discuss, propose and provide our services.</li>
              <li>To send business communications about our services to medical practices (see “Email communications”).</li>
              <li>To operate, maintain and protect the website, including preventing spam and abuse of our forms.</li>
              <li>To meet legal, accounting and regulatory obligations.</li>
            </ul>
            <p>We do not sell personal information, and we do not share it with third parties for their own marketing.</p>

            <h2>Email communications</h2>
            <p>
              We may email medical practices to introduce our services, using business contact information the practice
              has published. Every message identifies APEX REVENUE SOLUTIONS, includes our postal address and gives a way
              to opt out. To stop receiving our emails, reply “unsubscribe” to any message or write to {mail}. We honor
              opt-out requests promptly, and in any case within 10 business days, and we keep a record of the request so
              that you are not contacted again.
            </p>

            <h2>Service providers</h2>
            <p>We use a small number of providers to run our business, each only for the purpose listed:</p>
            <ul>
              <li><strong>Vercel</strong> hosts this website.</li>
              <li><strong>Microsoft 365</strong> provides our email.</li>
              <li><strong>Resend</strong> delivers consultation requests from the website to our team inbox.</li>
              <li><strong>Cloudflare</strong> may provide a security check on our forms to confirm a request comes from a person.</li>
              <li>Some images and videos on this website load from <strong>Unsplash</strong> and <strong>Mixkit</strong>,
                which receive the technical information any website request includes.</li>
            </ul>
            <p>We may also disclose information if required by law, or to protect our rights, our clients or others.</p>

            <h2>Protected health information</h2>
            <p>
              This website is not designed to collect protected health information (PHI). Please do not include patient
              information in a consultation request or an unsolicited email. PHI that we handle for clients is governed by
              a Business Associate Agreement and the HIPAA Privacy and Security Rules, not by this website policy.
            </p>

            <h2>Retention</h2>
            <p>
              We keep inquiry and business contact information for as long as needed for the purposes above, for the
              length of any client relationship, and as required for legal and accounting purposes. We keep opt-out
              records for as long as needed to honor them.
            </p>

            <h2>Security</h2>
            <p>
              The website is served only over encrypted connections (HTTPS), and access to the information we hold is
              limited to the people who need it to do their work. No method of transmission or storage is completely
              secure, but we take reasonable measures to protect the information we hold.
            </p>

            <h2>Your choices and rights</h2>
            <p>
              You can ask us to tell you what information we hold about you, to correct it, or to delete it, and you can
              opt out of our emails at any time. Send requests to {mail}. Depending on where you live, you may have
              additional rights under applicable law; we will respond to requests as that law requires and will not treat
              you differently for making one.
            </p>

            <h2>Children</h2>
            <p>
              This website is intended for medical practices and healthcare professionals. It is not directed to children
              under 16, and we do not knowingly collect their information.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The date at the top shows when it last changed; material
              changes will be posted on this page.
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
