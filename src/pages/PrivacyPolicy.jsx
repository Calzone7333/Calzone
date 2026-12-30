import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const linkClass =
  'text-[#DB3269] underline decoration-[#DB3269]/30 underline-offset-4 hover:decoration-[#DB3269] transition-colors break-words';

const BulletList = ({ items }) => (
  <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-1.5">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3">
        <span className="w-1 h-1 bg-[#DB3269] mt-[11px] shrink-0" aria-hidden="true" />
        <span className="min-w-0">{item}</span>
      </li>
    ))}
  </ul>
);

const DefinitionList = ({ items, columns = 'sm:grid-cols-2' }) => (
  <dl className={`grid ${columns} gap-x-10 gap-y-2.5`}>
    {items.map(({ term, detail }) => (
      <div key={term}>
        <dt className="font-semibold text-[#222222]">{term}</dt>
        <dd>{detail}</dd>
      </div>
    ))}
  </dl>
);

const sections = [
  {
    id: 'introduction',
    title: 'Introduction',
    content: (
      <p>
        This Privacy Policy describes how personal information is collected, used, disclosed and protected when you visit
        calzone.co.in or engage Calzone Financial Solutions for business registration, compliance, taxation, accounting
        and related services. The website is operated by Calzone.
      </p>
    ),
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    content: (
      <>
        <p>
          The website has no user accounts, enquiry forms or online payments. Personal information is provided by phone, by
          email, in person or during a service engagement, and may include:
        </p>
        <DefinitionList
          items={[
            { term: 'Contact details', detail: 'Name, phone number, email and postal address.' },
            { term: 'Identity and address proof', detail: 'PAN, Aadhaar, passport or similar documents.' },
            { term: 'Business and employee details', detail: 'Office, ownership, management and payroll data.' },
            { term: 'Financial and tax records', detail: 'Bank, accounting, GST and income records.' },
          ]}
        />
        <p>
          Technical information, such as IP address, browser, device type and pages requested, may be collected
          automatically. Information about another person should be provided only with proper authority. Certain services
          cannot be completed without the required documents.
        </p>
      </>
    ),
  },
  {
    id: 'use-of-information',
    title: 'How Personal Information Is Used',
    content: (
      <BulletList
        items={[
          'Handling enquiries and service requests',
          'Preparing and submitting required filings',
          'Sharing updates on documents and due dates',
          'Operating and securing the website',
          'Meeting legal, tax and regulatory obligations',
          'Resolving complaints and disputes',
        ]}
      />
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and Tracking Technologies',
    content: (
      <p>
        Google Tag Manager is used to manage website tags. This and other embedded Google services may use cookies or
        similar technologies. Cookies can be blocked or deleted through browser settings, although some features may then
        not function as intended.
      </p>
    ),
  },
  {
    id: 'information-sharing',
    title: 'Information Sharing and Disclosure',
    content: (
      <>
        <p>Where necessary, personal information may be disclosed to:</p>
        <BulletList
          items={[
            'Government departments and regulators, for requested applications and filings',
            'Banks, lenders or investors, for funding applications made at your request',
            'Professionals and service providers supporting service delivery or the website',
            'Courts, law enforcement or other authorities, where required by law',
          ]}
        />
      </>
    ),
  },
  {
    id: 'third-party-services',
    title: 'Third-Party Services and External Links',
    content: (
      <p>
        The website loads Google Tag Manager and Google Fonts, and displays Google Maps on
        the <Link to="/contact-us" className={linkClass}>Contact Us</Link> page. These services receive technical
        information such as your IP address, as described in
        the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>Google Privacy Policy</a>.
        Linked websites, including social media platforms, operate under their own policies, and no responsibility is
        accepted for their content or privacy practices.
      </p>
    ),
  },
  {
    id: 'security-retention',
    title: 'Data Security and Retention',
    content: (
      <>
        <p>
          Reasonable safeguards are used to protect personal information against unauthorised access, loss, misuse or
          alteration. However, no method of electronic transmission or storage is completely secure.
        </p>
        <p>
          Personal information is retained only for as long as necessary to fulfil the purposes for which it was collected
          and to comply with applicable legal and regulatory requirements. Information is securely deleted or anonymised
          when it is no longer required, subject to applicable retention obligations.
        </p>
      </>
    ),
  },
  {
    id: 'privacy-rights',
    title: 'Your Privacy Rights and Data Requests',
    content: (
      <p>
        Subject to applicable Indian law, including the Digital Personal Data Protection Act, 2023 as its provisions take
        effect, you may request access to, correction of or erasure of your personal information, withdraw consent, or
        raise a complaint about its handling. Identity verification may be required. Withdrawal of consent does not affect
        processing already carried out or filings already submitted.
      </p>
    ),
  },
  {
    id: 'policy-updates',
    title: 'Policy Updates',
    content: (
      <p>
        This policy may be revised to reflect changes in services, the website or legal requirements. The current version
        is published on this page with the date of its last update.
      </p>
    ),
  },
  {
    id: 'contact-information',
    title: 'Contact Information',
    content: (
      <>
        <p>For privacy-related questions, requests or concerns, please use the contact details below.</p>
        <address className="not-italic">
          <DefinitionList
            columns="sm:grid-cols-[auto_auto_minmax(0,1fr)]"
            items={[
              { term: 'Phone', detail: <a href="tel:+91-9655771091" className={linkClass}>+91-9655771091</a> },
              { term: 'Email', detail: <a href="mailto:deepak@hado.co.in" className={linkClass}>deepak@hado.co.in</a> },
              { term: 'Office', detail: '32, 1st Main Road, Ayyappa Nagar, Virugambakkam, Chennai-600092.' },
            ]}
          />
        </address>
      </>
    ),
  },
];

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="pt-[88px] bg-white font-sans">
      {/* Title band */}
      <header className="bg-[#F9F9F9] border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-7 pb-8">
          <nav className="flex items-center gap-2 text-[12px] text-gray-500 mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#DB3269]">Home</Link>
            <ChevronRight size={10} aria-hidden="true" />
            <span className="text-[#DB3269]" aria-current="page">Privacy Policy</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 md:gap-12">
            <div>
              <h1 className="text-[30px] md:text-[38px] leading-tight text-[#222222]">Privacy Policy</h1>
              <p className="mt-2 text-[15px] leading-[25px] text-[#585858]">
                How personal information is handled across our website and professional services.
              </p>
            </div>
            <p className="shrink-0 border-l-2 border-[#DB3269] pl-4 text-[13px] leading-[20px] text-[#585858]">
              Last updated
              <time dateTime="2026-12-30" className="block text-[15px] font-semibold text-[#222222]">30 December 2026</time>
            </p>
          </div>
        </div>
      </header>

      {/* Policy sections */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-1 pb-4 divide-y divide-gray-200">
        {sections.map(({ id, title, content }, index) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-heading`}
            className="scroll-mt-20 py-5 grid lg:grid-cols-[300px_minmax(0,1fr)] gap-x-12 gap-y-3"
          >
            <div className="flex items-baseline gap-4">
              <span className="w-6 shrink-0 text-[13px] font-semibold tabular-nums text-[#DB3269]" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 id={`${id}-heading`} className="text-[17px] leading-[25px] text-[#222222]">{title}</h2>
            </div>
            <div className="text-[14px] leading-[24px] text-[#4a4a4a] space-y-3">{content}</div>
          </section>
        ))}
      </div>
    </article>
  );
};

export default PrivacyPolicy;
