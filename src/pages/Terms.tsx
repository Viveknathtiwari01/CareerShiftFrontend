import { Link } from "react-router-dom";
import { LegalPageLayout, LegalSection } from "@/components/legal/LegalPageLayout";
import { PageSEO, buildBreadcrumbSchema } from "@/components/seo/PageSEO";

export default function Terms() {
  return (
    <>
      <PageSEO
        title="Terms & Conditions (Including Refund Policy) | CareerShift"
        description="Terms & Conditions governing CareerShift, including pricing, report generations, AI-assisted analysis disclaimers, and Section 18 No-Refund Policy."
        path="/terms"
        jsonLd={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms" },
        ])}
      />
      <LegalPageLayout
      title="Terms & Conditions"
      lastUpdated="September 2026"
      badge="Terms"
      description="The rules that govern your use of CareerShift- written clearly so you know what to expect."
    >
      <LegalSection title="Welcome">
        <p>Welcome to CareerShift.</p>
        <p>CareerShift is a career intelligence platform operated by Noorak Ventures FZE LLC, Ajman, United Arab Emirates (“Noorak Ventures”, “CareerShift”, “we”, “our” or “us”).</p>
        <p>These Terms & Conditions (“Terms”) govern your access to and use of the CareerShift website, platform, assessments, reports and related digital services.</p>
        <p>
          By creating an account, purchasing a CareerShift service or using the platform, you agree to these Terms and acknowledge our{" "}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
        <p>Please read these Terms before using CareerShift.</p>
      </LegalSection>

      <LegalSection title="1. What CareerShift Does">
        <p>CareerShift is designed to help working professionals understand how changing technology and artificial intelligence may affect their work, skills and career development.</p>
        <p>CareerShift provides access to a personalized career assessment and CareerShift career intelligence report.</p>
        <p>Depending on your role and the information you provide, CareerShift may analyze:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Your job role and professional context</li>
          <li>Competencies and skills</li>
          <li>Tasks and work activities</li>
          <li>Opportunities to BUILD IT- strengthen or develop human capabilities</li>
          <li>Opportunities to BOT IT- automate suitable activities</li>
          <li>Opportunities to BLEND IT- combine human capability with AI or other technology</li>
          <li>Relevant AI and technology tools</li>
          <li>Learning and development opportunities</li>
          <li>Career-related insights and recommendations</li>
        </ul>
        <p>Not every recommendation, tool or BUILD IT, BOT IT or BLEND IT opportunity will apply to every user or role.</p>
        <p>CareerShift provides career intelligence and guidance. It does not guarantee any particular career or employment outcome.</p>
      </LegalSection>

      <LegalSection title="2. How Your CareerShift Report Is Created">
        <p>CareerShift is not simply a report generated from a single AI prompt.</p>
        <p>Your CareerShift experience combines:</p>
        <p className="font-semibold">Information You Provide → CareerShift Intelligence → AI-Assisted Analysis → Your CareerShift Report</p>
        <p>CareerShift uses structured career intelligence relating to areas such as industries, roles, competencies, skills, tasks and work activities.</p>
        <p>Information you provide during your assessment is mapped against relevant CareerShift intelligence.</p>
        <p>Artificial intelligence and large language models (“LLMs”) may then support parts of the process by helping analyze, organize, interpret, collate and present information and identify potentially relevant technologies, tools and opportunities.</p>
        <p>The resulting CareerShift report is intended to help you explore what you may need to BUILD, what could potentially be BOT, and where your capabilities could BLEND with technology.</p>
        <p>AI supports this process. It does not replace your judgment.</p>
      </LegalSection>

      <LegalSection title="3. Who Can Use CareerShift">
        <p>You must be at least 18 years old to create an account or purchase CareerShift services.</p>
        <p>CareerShift is available internationally, subject to applicable laws, technical availability and any restrictions applicable to particular services.</p>
        <p>CareerShift may be used by:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Individuals for legitimate personal and professional development purposes; and</li>
          <li>Businesses and organizations for legitimate professional purposes.</li>
        </ul>
        <p>If you access or purchase CareerShift on behalf of an organization, you confirm that you have appropriate authority to do so.</p>
      </LegalSection>

      <LegalSection title="4. Your CareerShift Account">
        <p>You must create an account before completing a paid CareerShift assessment and generating your CareerShift report.</p>
        <p>You are responsible for:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Providing accurate and current information</li>
          <li>Maintaining the confidentiality of your login credentials</li>
          <li>Activities conducted through your account</li>
          <li>Taking reasonable steps to prevent unauthorized access</li>
          <li>Informing CareerShift if you reasonably believe your account has been accessed without authorization</li>
        </ul>
        <p>You must not sell, transfer or provide unauthorized access to your CareerShift account.</p>
      </LegalSection>

      <LegalSection title="5. One Profile, One Job Role">
        <p>A CareerShift assessment is created around one primary job role.</p>
        <p>When creating your profile, you provide core information such as your industry and job role.</p>
        <p>Once your core profile has been confirmed and the assessment begins, the same purchased assessment cannot be used to create CareerShift reports for completely different roles or industries.</p>
        <p>CareerShift may allow you to edit permitted assessment information so you can correct or refine your inputs.</p>
        <p>One purchased assessment does not provide unlimited assessments across different professions, industries or job roles.</p>
        <p>A new role assessment may require a separate purchase.</p>
      </LegalSection>

      <LegalSection title="6. Your Three Report Generations">
        <p>Each eligible CareerShift purchase currently allows you to generate or regenerate your CareerShift report up to three times.</p>
        <p>These opportunities allow you to review permitted inputs, make adjustments and refine your assessment.</p>
        <p>Once the permitted report generations have been used, the assessment is treated as completed and no further regeneration is included in that purchase.</p>
        <p>Additional assessments or reports may require a new purchase.</p>
        <p>CareerShift may change the number of permitted generations for future products or purchases without normally affecting the entitlement attached to a purchase already completed.</p>
      </LegalSection>

      <LegalSection title="7. Information You Provide">
        <p>The quality and relevance of your CareerShift report depend significantly on the information you provide.</p>
        <p>You are responsible for ensuring that information submitted through CareerShift is reasonably accurate, complete, current and relevant.</p>
        <p>This may include:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Role and industry information</li>
          <li>Professional experience</li>
          <li>Competencies and skills</li>
          <li>Tasks and responsibilities</li>
          <li>Time and frequency information</li>
          <li>Career information</li>
          <li>Assessment responses</li>
          <li>CVs or résumés</li>
          <li>Job descriptions</li>
          <li>Other professional information you choose to provide</li>
        </ul>
        <p>CareerShift cannot guarantee relevant or accurate recommendations where information supplied by you is inaccurate, incomplete, misleading or outdated.</p>
      </LegalSection>

      <LegalSection title="8. Documents You Upload">
        <p>CareerShift may allow you to upload a CV, résumé, job description or other relevant professional document.</p>
        <p>By uploading a document, you confirm that you have the right to provide and use it for this purpose.</p>
        <p>You should not upload:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Confidential employer information you are not authorized to disclose</li>
          <li>Trade secrets</li>
          <li>Personal information belonging to another person without appropriate authorization</li>
          <li>Illegal, malicious or harmful material</li>
          <li>Documents or content you do not have the right to use</li>
          <li>Unnecessary sensitive information</li>
        </ul>
        <p>Information contained in uploaded documents may be processed to support your CareerShift assessment and report.</p>
        <p>
          How personal information is handled is explained in our{" "}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection title="9. AI-Assisted Analysis and Responsible Use">
        <p>Artificial intelligence is an important supporting technology within CareerShift, but AI systems are evolving and are not infallible.</p>
        <p>AI-generated or AI-assisted outputs may sometimes be:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Incomplete</li>
          <li>Incorrect</li>
          <li>Inconsistent</li>
          <li>Outdated</li>
          <li>Based on an imperfect interpretation of the information provided</li>
        </ul>
        <p>CareerShift therefore does not claim that every recommendation will be 100% accurate.</p>
        <p>CareerShift is designed to support human judgment rather than replace it.</p>
        <p>You are responsible for considering your circumstances and applying appropriate professional judgment before acting upon CareerShift recommendations.</p>
      </LegalSection>

      <LegalSection title="10. BUILD IT, BOT IT and BLEND IT">
        <p>CareerShift may analyze your work through three lenses, wherever relevant.</p>
        <p>BUILD IT identifies capabilities where strengthening or developing human capability may be valuable.</p>
        <p>BOT IT identifies tasks or activities where automation may represent an opportunity.</p>
        <p>BLEND IT identifies areas where human capability may potentially be strengthened through AI or other technology.</p>
        <p>These classifications identify potential opportunities.</p>
        <p>They do not guarantee that a task can or should be automated, that a particular technology will work within your organization, or that developing a particular skill will produce a particular career outcome.</p>
      </LegalSection>

      <LegalSection title="11. CareerShift Is Guidance- Not a Career Guarantee">
        <p>CareerShift does not make career decisions for you.</p>
        <p>CareerShift does not guarantee:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Employment or a new job</li>
          <li>Promotion</li>
          <li>Salary increases</li>
          <li>Career progression or career success</li>
          <li>Job security</li>
          <li>Protection against redundancy or organizational restructuring</li>
          <li>Future demand for a particular occupation</li>
          <li>Accuracy of future labour-market predictions</li>
          <li>Acceptance into training or certification</li>
          <li>A particular return from developing a skill</li>
          <li>A particular result from adopting an AI or technology tool</li>
        </ul>
        <p>Career outcomes depend on many factors outside CareerShift’s control, including your skills, experience, performance, decisions, location, employer, industry, economic conditions, organizational circumstances, technological developments and labour-market conditions.</p>
      </LegalSection>

      <LegalSection title="12. Major Career and Financial Decisions">
        <p>Your CareerShift report should be treated as one source of career intelligence, not the sole basis for significant professional or financial decisions.</p>
        <p>You should not rely solely on CareerShift when deciding whether to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Resign from employment</li>
          <li>Accept or reject employment</li>
          <li>Change careers</li>
          <li>Make significant financial commitments</li>
          <li>Purchase technology or software</li>
          <li>Purchase education or training</li>
          <li>Make investment or business decisions</li>
        </ul>
        <p>CareerShift does not know every aspect of your personal, financial, professional or organizational circumstances.</p>
        <p>Where appropriate, consider your circumstances carefully and obtain suitable independent professional advice.</p>
      </LegalSection>

      <LegalSection title="13. Business and Employer Use">
        <p>CareerShift may also be used by businesses and organizations to support professional development, workforce understanding, learning and career-related conversations.</p>
        <p>CareerShift is not intended to operate as the sole decision-maker for significant employment decisions.</p>
        <p>Organizations should not rely solely on CareerShift to make decisions concerning:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Recruitment or hiring</li>
          <li>Termination</li>
          <li>Promotion or demotion</li>
          <li>Compensation</li>
          <li>Disciplinary action</li>
          <li>Other significant employment decisions</li>
        </ul>
        <p>Organizations remain responsible for their own employment and workforce decisions and for complying with laws applicable to those decisions.</p>
        <p>Access by an organization to individual employee information or reports may be subject to additional privacy arrangements, agreements or enterprise terms where applicable.</p>
      </LegalSection>

      <LegalSection title="14. Third-Party AI Tools and Services">
        <p>CareerShift may identify AI tools, software, learning resources, platforms or services that could be relevant to your work.</p>
        <p>Technology changes rapidly.</p>
        <p>Unless expressly stated otherwise, CareerShift does not own, operate or control a third-party provider simply because its product appears within CareerShift or your report.</p>
        <p>CareerShift does not guarantee a third-party product’s:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Continued availability</li>
          <li>Pricing</li>
          <li>Features</li>
          <li>Accuracy</li>
          <li>Security</li>
          <li>Privacy practices</li>
          <li>Compatibility</li>
          <li>Performance</li>
          <li>Terms</li>
          <li>Future development</li>
          <li>Continued suitability</li>
        </ul>
        <p>A recommendation reflects information available when your analysis is generated and may subsequently become outdated.</p>
        <p>You are responsible for reviewing a third party’s current information, terms, privacy practices, pricing and suitability before using or purchasing its products or services.</p>
      </LegalSection>

      <LegalSection title="15. Affiliate and Commercial Relationships">
        <p>CareerShift may establish affiliate, referral, partnership or other commercial relationships with selected technology, learning or service providers.</p>
        <p>CareerShift may receive a commission, referral fee or other benefit if a user purchases certain products or services through a CareerShift referral.</p>
        <p>Where appropriate or required, such relationships will be disclosed.</p>
        <p>A commercial relationship does not guarantee that a product or service is suitable for you.</p>
        <p>You remain responsible for evaluating third-party products and services before purchasing them.</p>
      </LegalSection>

      <LegalSection title="16. Pricing and Payment">
        <p>CareerShift currently operates on a one-time purchase model for its CareerShift assessment and report.</p>
        <p>The price displayed at checkout at the time of purchase is the price applicable to your transaction.</p>
        <p>CareerShift may offer introductory pricing, early-bird offers, promotional pricing, discount codes or other offers.</p>
        <p>We may change prices for future purchases without affecting purchases already completed.</p>
        <p>Applicable taxes, currency conversion charges or payment-provider fees may apply depending on your location and payment method.</p>
      </LegalSection>

      <LegalSection title="17. Report Generation and Technical Delays">
        <p>CareerShift reports are generated using digital systems, CareerShift intelligence and AI-supported technologies.</p>
        <p>Reports are generally expected to be generated shortly after completion of the required assessment process. Generation times are estimates and are not guaranteed.</p>
        <p>Report generation may be affected by:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Internet connectivity</li>
          <li>Platform demand</li>
          <li>Server availability</li>
          <li>Third-party technology</li>
          <li>AI or LLM availability</li>
          <li>Maintenance</li>
          <li>Unexpected technical issues</li>
        </ul>
        <p>If generation is interrupted, you should return to your CareerShift account and attempt to access or regenerate your report as permitted by the platform.</p>
        <p>Where a verified technical problem affects generation, CareerShift may restore access or provide another reasonable opportunity to generate the affected report.</p>
      </LegalSection>

      <LegalSection title="18. No-Refund Policy">
        <p>CareerShift provides access to a personalized digital assessment and CareerShift career intelligence report.</p>
        <p>The service uses platform resources, CareerShift intelligence and AI/LLM processing once you begin using the purchased service.</p>
        <p>All CareerShift purchases are final and non-refundable once access to the purchased assessment has been provided or the assessment/report-generation process has begun.</p>
        <p>This includes circumstances where:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>You change your mind</li>
          <li>You decide not to complete the assessment</li>
          <li>You disagree with your report or recommendations</li>
          <li>You choose not to act upon your recommendations</li>
          <li>Your circumstances change</li>
          <li>A recommended third-party service subsequently changes</li>
          <li>Report generation experiences a temporary technical delay</li>
        </ul>
        <p>If a technical issue interrupts generation, CareerShift will make reasonable efforts to restore access or enable generation or regeneration within the opportunities included with your purchase.</p>
        <p>A temporary technical issue does not by itself create a right to a refund where CareerShift remains able to provide the purchased service.</p>
        <p>Nothing in this section excludes any refund, remedy or consumer right that cannot legally be excluded under applicable law.</p>
        <p>Payment or technical concerns can be submitted through our Contact Us page.</p>
      </LegalSection>

      <LegalSection title="19. Your CareerShift Report">
        <p>Once generated, you may:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>View your report</li>
          <li>Download it</li>
          <li>Print it</li>
          <li>Keep it for your records</li>
          <li>Share it privately with a coach, mentor, employer or professional adviser</li>
          <li>Share or publish your own report publicly</li>
        </ul>
        <p>Your CareerShift report is provided for your personal or legitimate professional use.</p>
        <p>You may not commercially resell, license or commercially redistribute your report or CareerShift’s underlying proprietary methodology, datasets, frameworks or intelligence.</p>
        <p>If you publicly share your report, you are responsible for considering whether it contains information you prefer to keep private.</p>
      </LegalSection>

      <LegalSection title="20. CareerShift Intellectual Property">
        <p>CareerShift and its underlying intellectual property are owned by Noorak Ventures FZE LLC and/or its licensors, as applicable.</p>
        <p>This includes, where legally protectable:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>CareerShift branding</li>
          <li>CareerShift platform</li>
          <li>CareerShift frameworks and methodologies</li>
          <li>BUILD IT, BOT IT and BLEND IT framework and associated methodology</li>
          <li>Career intelligence structures</li>
          <li>Competency frameworks and mappings</li>
          <li>Skills and task structures</li>
          <li>Proprietary databases and compilations</li>
          <li>Mapping and recommendation logic</li>
          <li>Assessment design</li>
          <li>Report structures and presentation</li>
          <li>Original content</li>
          <li>Software and technology</li>
          <li>Designs, graphics and interfaces</li>
        </ul>
        <p>Purchasing CareerShift does not transfer ownership of CareerShift’s platform, technology, datasets, databases, methodology or other intellectual property to you.</p>
      </LegalSection>

      <LegalSection title="21. Prohibited Uses">
        <p>You must not:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Scrape or systematically extract CareerShift data</li>
          <li>Copy or reproduce proprietary databases or datasets</li>
          <li>Reverse engineer the platform</li>
          <li>Attempt to discover proprietary scoring, mapping or recommendation logic</li>
          <li>Use automated systems to extract CareerShift content without authorization</li>
          <li>Reproduce CareerShift’s proprietary framework or intelligence to create or support a competing product</li>
          <li>Commercially resell unauthorized copies of reports or content</li>
          <li>Attempt unauthorized access to CareerShift systems or accounts</li>
          <li>Introduce malware or harmful code</li>
          <li>Use CareerShift for fraudulent, unlawful or abusive purposes</li>
          <li>Circumvent security or platform restrictions</li>
          <li>Misrepresent CareerShift content or methodology as your own</li>
        </ul>
        <p>We may restrict, suspend or terminate access where we reasonably believe these Terms have been violated.</p>
      </LegalSection>

      <LegalSection title="22. Suspension or Termination">
        <p>CareerShift may suspend, restrict or terminate access where reasonably necessary because of:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Fraud or suspected fraud</li>
          <li>Payment abuse</li>
          <li>Security threats</li>
          <li>Unauthorized access</li>
          <li>Scraping or systematic data extraction</li>
          <li>Reverse engineering</li>
          <li>Intellectual-property infringement</li>
          <li>Serious or repeated violations of these Terms</li>
          <li>Unlawful or abusive use</li>
        </ul>
        <p>Where appropriate and reasonably possible, CareerShift may provide notice or an opportunity to resolve the issue.</p>
      </LegalSection>

      <LegalSection title="23. Cookies, Analytics and Website Technologies">
        <p>CareerShift may use cookies and similar technologies to operate, secure, understand and improve the website.</p>
        <p>These may include:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Essential technologies required for functions such as account access, security and core platform operation.</li>
          <li>Analytics technologies that help us understand how CareerShift is used and improve the user experience.</li>
          <li>Advertising or marketing technologies that may help us understand campaign effectiveness and conversions.</li>
        </ul>
        <p>Where applicable law requires consent or another user choice before optional technologies are used, CareerShift will provide appropriate controls.</p>
        <p>These may include options to Accept All, Reject Non-Essential or Manage Preferences.</p>
        <p>Where consent is legally required, declining optional analytics or advertising technologies will not prevent access to CareerShift’s core functionality where those technologies are not necessary to provide the service.</p>
        <p>
          Further information about personal data associated with these technologies is available in our{" "}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection title="24. Training, Bootcamps and Other Services">
        <p>CareerShift may separately offer bootcamps, workshops, learning programs, consulting or other professional-development services.</p>
        <p>Purchasing a CareerShift assessment or report does not automatically include these services unless expressly stated.</p>
        <p>Additional terms relating to registration, attendance, payment, cancellation, rescheduling or refunds may apply to individual programs and will be presented where applicable.</p>
      </LegalSection>

      <LegalSection title="25. Keeping CareerShift Current">
        <p>Careers, technology and AI tools continually change.</p>
        <p>CareerShift may therefore update its:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Career intelligence</li>
          <li>Competency and skill information</li>
          <li>Task mappings</li>
          <li>AI capabilities</li>
          <li>Tool information</li>
          <li>Recommendations</li>
          <li>Platform functionality</li>
        </ul>
        <p>Your CareerShift report represents analysis generated using the information, intelligence and technologies available at the relevant time.</p>
        <p>It should not be interpreted as a permanent prediction about a profession, technology or labour market.</p>
      </LegalSection>

      <LegalSection title="26. Availability and Changes to CareerShift">
        <p>We may add, modify, update or remove CareerShift features, recommendations, tools or platform functionality.</p>
        <p>We do not guarantee uninterrupted availability of every feature.</p>
        <p>Access may occasionally be interrupted for maintenance, upgrades, security, third-party service disruption, technical issues or legal requirements.</p>
        <p>CareerShift will make reasonable efforts to maintain service availability but cannot guarantee uninterrupted or error-free operation.</p>
      </LegalSection>

      <LegalSection title="27. Limitation of Liability">
        <p>To the maximum extent permitted by applicable law, CareerShift and Noorak Ventures FZE LLC will not be responsible for losses resulting solely from a user’s decision to rely on CareerShift recommendations for employment, career, education, technology, investment, business or other significant decisions.</p>
        <p>CareerShift is also not responsible for the independent actions, products, services, availability, security or performance of third-party providers referenced through CareerShift.</p>
        <p>You remain responsible for decisions you make using the information available to you.</p>
        <p>Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited under applicable law.</p>
      </LegalSection>

      <LegalSection title="28. Privacy">
        <p>
          Your use of CareerShift is governed alongside these Terms by our{" "}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
        <p>The Privacy Policy explains how Noorak Ventures FZE LLC collects, processes, uses, shares, retains and protects personal information and explains applicable privacy choices and rights.</p>
        <p>By using CareerShift, you acknowledge that you have had the opportunity to review the Privacy Policy.</p>
      </LegalSection>

      <LegalSection title="29. Changes to These Terms">
        <p>CareerShift may update these Terms to reflect changes to our platform, products, technology, business practices or legal requirements.</p>
        <p>The latest version will be published on the CareerShift website together with its most recent update date.</p>
        <p>Where required by applicable law, material changes affecting existing users will be communicated appropriately.</p>
      </LegalSection>

      <LegalSection title="30. Governing Law and Jurisdiction">
        <p>These Terms and your use of CareerShift are governed by the applicable laws of the United Arab Emirates and the Emirate of Ajman, subject to mandatory laws or consumer protections that may apply.</p>
        <p>Any dispute should first be raised through our Contact Us page so that CareerShift has an opportunity to review and attempt to resolve it.</p>
        <p>If a dispute cannot be resolved, it will be subject to the jurisdiction of the competent courts or authorities applicable to Noorak Ventures FZE LLC in Ajman, United Arab Emirates, unless applicable mandatory law requires otherwise.</p>
        <p>For users outside the UAE, nothing in these Terms is intended to exclude mandatory consumer rights that may apply under the laws of their jurisdiction.</p>
      </LegalSection>

      <LegalSection title="31. Contact Us">
        <p>Questions, complaints, privacy concerns, payment issues, technical problems or questions about these Terms can be submitted through the Contact Us page on the CareerShift website.</p>
        <p>CareerShift is operated by:</p>
        <p>
          Noorak Ventures FZE LLC<br />
          Ajman, United Arab Emirates
        </p>
        <div className="mt-8 rounded-xl border border-[#FDCF58]/40 bg-[#FDCF58]/10 p-5">
          <p className="font-display text-lg font-bold text-[#0B1D3A]">CareerShift</p>
          <p className="mt-1 text-sm text-[#3B4A72]">Bridge Your Career to the AI Future.</p>
          <p className="mt-3 text-sm text-[#3B4A72]">
            Also see our{" "}
            <Link to="/privacy" className="font-semibold text-[#0B1D3A] underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </LegalSection>
    </LegalPageLayout>
    </>
  );
}
