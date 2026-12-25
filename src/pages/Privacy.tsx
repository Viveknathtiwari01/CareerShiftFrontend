import { Link } from "react-router-dom";
import { LegalPageLayout, LegalSection } from "@/components/legal/LegalPageLayout";
import { PageSEO, buildBreadcrumbSchema } from "@/components/seo/PageSEO";

export default function Privacy() {
  return (
    <>
      <PageSEO
        title="Privacy Policy | CareerShift"
        description="How CareerShift (Noorak Ventures FZE LLC) collects, uses, and protects your personal information and uploaded documents."
        path="/privacy"
        jsonLd={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="September 2026"
      badge="Privacy"
      description="How CareerShift collects, uses, and protects your personal information - clearly and transparently."
    >
      <LegalSection title="Introduction">
        <p>CareerShift is operated by Noorak Ventures FZE LLC (“Noorak Ventures”, “CareerShift”, “we”, “us” or “our”).</p>
        <p>We respect your privacy and are committed to handling your personal information responsibly and transparently.</p>
        <p>This Privacy Policy explains what information we collect when you use CareerShift, why we collect it, how we use and protect it, and the choices and rights available to you.</p>
      </LegalSection>

      <LegalSection title="1. Information We Collect">
        <p>When you use CareerShift, we may collect information that you provide directly to us, including:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Your name and contact information</li>
          <li>Job title, role, industry and professional experience</li>
          <li>Career goals and preferences</li>
          <li>Skills, competencies and work-related information</li>
          <li>Information about the tasks and activities you perform</li>
          <li>Your responses to CareerShift questions and assessments</li>
          <li>Documents you choose to upload, such as your CV, résumé or job description</li>
          <li>Information required to process purchases and transactions</li>
          <li>Information you provide when contacting us</li>
        </ul>
        <p>We may also collect certain technical and usage information when you use our website, such as device, browser and website interaction information.</p>
        <p>We ask that you do not provide sensitive or confidential personal information unless it is specifically required for the service.</p>
      </LegalSection>

      <LegalSection title="2. Why We Use Your Information">
        <p>We process your information where necessary to provide the CareerShift services you request, where you have provided consent, where necessary to meet applicable legal requirements, and for legitimate operational purposes permitted by applicable law.</p>
        <p>Your information may be used to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Create and maintain your CareerShift profile</li>
          <li>Map your role, competencies, skills and work activities</li>
          <li>Generate your CareerShift report</li>
          <li>Identify BUILD IT, BOT IT and BLEND IT opportunities</li>
          <li>Provide personalized career, skill-development, automation and AI-related insights</li>
          <li>Improve the accuracy, functionality and user experience of CareerShift</li>
          <li>Process purchases and provide services you request</li>
          <li>Provide customer support</li>
          <li>Protect the security and integrity of the platform</li>
          <li>Comply with applicable legal and regulatory requirements</li>
        </ul>
        <p>Where consent is required for a particular use of your personal information, we will request it appropriately.</p>
      </LegalSection>

      <LegalSection title="3. AI and Automated Processing">
        <p>CareerShift uses technology, including artificial intelligence and automated analysis, as part of generating personalized insights and recommendations.</p>
        <p>Information you provide may be processed to identify relevant skills and competencies, understand work activities, identify potential automation or augmentation opportunities, and generate recommendations.</p>
        <p>Automated outputs are intended to provide guidance and support your decision-making. They do not guarantee employment, career progression, salary increases or any particular professional outcome.</p>
        <p>Career and employment decisions should not be made solely on the basis of CareerShift’s automated recommendations.</p>
      </LegalSection>

      <LegalSection title="4. CVs, Résumés and Job Descriptions">
        <p>You may choose to upload a CV, résumé, job description or similar professional document.</p>
        <p>CareerShift may process information contained in these documents to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Populate relevant parts of your profile</li>
          <li>Identify your role, experience, skills and competencies</li>
          <li>Map work activities and tasks</li>
          <li>Generate your CareerShift analysis and report</li>
        </ul>
        <p>Please do not upload documents containing personal information about another person unless you have the right to provide that information.</p>
        <p>You should also avoid including unnecessary sensitive, confidential or proprietary information.</p>
      </LegalSection>

      <LegalSection title="5. Sharing Your Information">
        <p>CareerShift does not sell your personal information.</p>
        <p>We may use trusted service providers where necessary to operate CareerShift. These may include providers supporting technology infrastructure, hosting, artificial intelligence functionality, analytics, communications, security and payment processing.</p>
        <p>These providers may process information only to the extent necessary to provide the relevant service, subject to applicable contractual and legal requirements.</p>
        <p>We may also disclose information where required by applicable law, regulation, court order or lawful request from an appropriate authority, or where reasonably necessary to protect our legal rights, users or the security of CareerShift.</p>
      </LegalSection>

      <LegalSection title="6. International Data Transfers">
        <p>Some of the technology and service providers used to operate CareerShift may process or store information outside the United Arab Emirates.</p>
        <p>Where personal information is transferred internationally, Noorak Ventures FZE LLC will take appropriate measures required under applicable data-protection laws to protect that information.</p>
      </LegalSection>

      <LegalSection title="7. How We Protect Your Information">
        <p>We take reasonable technical and organizational measures designed to protect personal information from unauthorized access, loss, misuse, alteration, disclosure or destruction.</p>
        <p>However, no online service, electronic transmission or storage system can guarantee absolute security.</p>
      </LegalSection>

      <LegalSection title="8. How Long We Keep Your Information">
        <p>We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, including providing CareerShift services, maintaining appropriate business records, resolving disputes and complying with applicable legal obligations.</p>
        <p>Where information is no longer reasonably required, we will take appropriate steps to delete or anonymize it, subject to applicable legal and operational requirements.</p>
      </LegalSection>

      <LegalSection title="9. Your Privacy Rights">
        <p>Subject to applicable law, you may have rights relating to your personal information, including the right to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Request information about the personal data we process about you</li>
          <li>Request access to your personal information</li>
          <li>Request correction of inaccurate or outdated information</li>
          <li>Request deletion of your personal information in applicable circumstances</li>
          <li>Request restriction or cessation of certain processing</li>
          <li>Withdraw consent where processing is based on your consent</li>
          <li>Object to certain automated processing where applicable</li>
          <li>Request transfer of your personal information where applicable</li>
          <li>Raise concerns or complaints regarding the handling of your personal information</li>
        </ul>
        <p>Withdrawal of consent does not affect processing that was lawfully carried out before consent was withdrawn.</p>
        <p>Certain rights may be subject to exceptions or limitations under applicable law.</p>
      </LegalSection>

      <LegalSection title="10. Marketing Communications">
        <p>We will not use your personal information to send promotional or marketing communications where separate consent is required unless you have provided that consent.</p>
        <p>If you choose to receive CareerShift updates or marketing communications, you may withdraw your consent or unsubscribe at any time using the method provided with the communication.</p>
        <p>Withdrawing from marketing communications will not prevent you from receiving essential communications relating to your account, purchases or CareerShift services.</p>
      </LegalSection>

      <LegalSection title="11. Cookies and Similar Technologies">
        <p>CareerShift may use cookies and similar technologies necessary to operate the website and may use additional technologies to understand website usage and improve our services.</p>
        <p>Where required by applicable law, we will request your consent before using non-essential cookies or similar tracking technologies.</p>
      </LegalSection>

      <LegalSection title="12. Third-Party Services and Links">
        <p>CareerShift may integrate with or provide links to third-party services.</p>
        <p>Where you choose to interact directly with an independent third-party service, its collection and use of your information may be governed by its own privacy policy.</p>
        <p>We encourage you to review the privacy practices of services you choose to use.</p>
      </LegalSection>

      <LegalSection title="13. Children’s Privacy">
        <p>CareerShift is intended for adults seeking career and professional-development support.</p>
        <p>We do not knowingly seek to collect personal information from children through CareerShift.</p>
      </LegalSection>

      <LegalSection title="14. Changes to This Privacy Policy">
        <p>We may update this Privacy Policy from time to time to reflect changes to CareerShift, our technology, our business practices or applicable legal requirements.</p>
        <p>The latest version will be made available on the CareerShift website, together with its most recent update date.</p>
        <p>Where a change materially affects how we process your personal information, we will provide appropriate notice where required.</p>
      </LegalSection>

      <LegalSection title="15. Contact Us and Privacy Requests">
        <p>If you have questions about this Privacy Policy, want to exercise your privacy rights, or have a concern about how your personal information is handled, you can contact us through the Contact Us page on the CareerShift website.</p>
        <p>Please select or state that your message relates to Privacy / Personal Data so that we can appropriately review your request.</p>
        <p className="mt-4 font-semibold text-[#0B1D3A]">Data Controller:</p>
        <p>
          Noorak Ventures FZE LLC<br />
          Operator of CareerShift<br />
          United Arab Emirates
        </p>
        <div className="mt-8 rounded-xl border border-[#FDCF58]/40 bg-[#FDCF58]/10 p-5">
          <p className="font-display text-lg font-bold text-[#0B1D3A]">CareerShift</p>
          <p className="mt-1 text-sm text-[#3B4A72]">Bridge Your Career to the AI Future.</p>
          <p className="mt-3 text-sm text-[#3B4A72]">
            Also see our{" "}
            <Link to="/terms" className="font-semibold text-[#0B1D3A] underline underline-offset-2">
              Terms & Conditions
            </Link>
            .
          </p>
        </div>
      </LegalSection>
    </LegalPageLayout>
    </>
  );
}
