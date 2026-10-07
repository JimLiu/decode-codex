import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r;
function i() {
  return (i = e(() => {
    (n(),
      (r = t({
        title: {
          id: `healthcareVerificationPage.title`,
          defaultMessage: `Confirm you are a clinician`,
          description: `Headline for the healthcare verification landing page`,
        },
        deferredTitle: {
          id: `healthcareVerificationPage.deferredTitle`,
          defaultMessage: `Set up your clinician workspace`,
          description: `Headline for NPI-first clinician enrollment before Persona identity verification`,
        },
        description: {
          id: `healthcareVerificationPage.description`,
          defaultMessage: `In order to sign up, verify that you are a clinician in the United States to access a secure ChatGPT for Clinicians workspace built for clinical workflows.`,
          description: `Body copy for the healthcare verification landing page`,
        },
        retryDescription: {
          id: `healthcareVerificationPage.retryDescription`,
          defaultMessage: `We could not confirm your credentials yet. Please try Persona again to continue.`,
          description: `Body copy shown when verification is still pending or failed`,
        },
        freshVerificationDescription: {
          id: `healthcareVerificationPage.freshVerificationDescription`,
          defaultMessage: `Please complete verification again to continue to the latest ChatGPT for Clinicians onboarding experience.`,
          description: `Body copy for testers repeating verification before creating a replacement workspace`,
        },
        verificationStartError: {
          id: `healthcareVerificationPage.verificationStartError`,
          defaultMessage: `Something went wrong while starting verification. Please try again later.`,
          description: `Error when Persona verification cannot start`,
        },
        verificationMaxAttemptsError: {
          id: `healthcareVerificationPage.verificationMaxAttemptsErrorWithHelpCenter`,
          defaultMessage: `You’ve reached the maximum number of verification attempts. To get help, visit the <helpCenter>Help Center</helpCenter> and open the chat bubble in the bottom-right corner.`,
          description: `Verification attempt limit error with a Help Center link explaining how to contact support`,
        },
        primaryCta: {
          id: `healthcareVerificationPage.primaryCta`,
          defaultMessage: `Start verification`,
          description: `Primary verification button`,
        },
        deferredVerificationDescription: {
          id: `healthcareVerificationPage.deferredVerificationDescription`,
          defaultMessage: `Enter your National Provider Identifier to set up your workspace. You’ll verify your identity before sending your first message.`,
          description: `Introduction to NPI-first clinician enrollment`,
        },
        npiLabel: {
          id: `healthcareVerificationPage.npiLabel`,
          defaultMessage: `National Provider Identifier (NPI)`,
          description: `Label for the clinician's 10-digit NPI input`,
        },
        npiPlaceholder: {
          id: `healthcareVerificationPage.npiPlaceholder`,
          defaultMessage: `Enter your 10-digit NPI`,
          description: `Placeholder for clinician's NPI`,
        },
        npiHelpText: {
          id: `healthcareVerificationPage.npiHelpText`,
          defaultMessage: `Use your 10-digit NPI to set up your workspace.`,
          description: `Helper explaining the NPI is used for workspace setup`,
        },
        npiContinueCta: {
          id: `healthcareVerificationPage.npiContinueCta`,
          defaultMessage: `Continue`,
          description: `Button submitting the clinician's NPI`,
        },
        npiValidationError: {
          id: `healthcareVerificationPage.npiValidationError`,
          defaultMessage: `Enter a valid 10-digit NPI to continue.`,
          description: `Error for a missing, malformed, or rejected NPI`,
        },
        npiPreverificationError: {
          id: `healthcareVerificationPage.npiPreverificationError`,
          defaultMessage: `Something went wrong while checking your NPI. Please try again.`,
          description: `Service or network error while checking the clinician's NPI`,
        },
        npiConfirmedCta: {
          id: `healthcareVerificationPage.npiConfirmedCta`,
          defaultMessage: `NPI accepted. Complete setup below.`,
          description: `Confirmation after NPI acceptance but before Persona identity verification`,
        },
        primaryCtaLoading: {
          id: `healthcareVerificationPage.primaryCtaLoading`,
          defaultMessage: `Checking your verification status...`,
          description: `Loading label while checking verification`,
        },
        retryCta: {
          id: `healthcareVerificationPage.retryCta`,
          defaultMessage: `Try Persona again`,
          description: `Button to retry pending or failed verification`,
        },
        freshVerificationCta: {
          id: `healthcareVerificationPage.freshVerificationCta`,
          defaultMessage: `Start verification again`,
          description: `Button for testers repeating verification for a replacement workspace`,
        },
        verifiedCta: {
          id: `healthcareVerificationPage.verifiedCta`,
          defaultMessage: `You are verified! Get started below.`,
          description: `Confirmation that clinician verification succeeded`,
        },
        existingWorkspaceDescription: {
          id: `healthcareVerificationPage.existingWorkspaceDescription`,
          defaultMessage: `You already have a ChatGPT for Clinicians workspace. Continue to ChatGPT to use it.`,
          description: `Guidance for a verified clinician with an existing workspace`,
        },
        existingWorkspaceCta: {
          id: `healthcareVerificationPage.existingWorkspaceCta`,
          defaultMessage: `You are verified! Continue to ChatGPT`,
          description: `Button to use an existing clinician workspace`,
        },
        secondaryCta: {
          id: `healthcareVerificationPage.secondaryCta`,
          defaultMessage: `Learn more`,
          description: `Button to scroll to verification information`,
        },
        homeLinkLabel: {
          id: `healthcareVerificationPage.homeLinkLabel`,
          defaultMessage: `ChatGPT Home`,
          description: `Accessible label for header home link`,
        },
        disclaimer: {
          id: `healthcareVerificationPage.disclaimer`,
          defaultMessage: `You will complete verification with Persona. The information you submit is used only to confirm your professional status.`,
          description: `Notice explaining how Persona verification data is used`,
        },
        deferredDisclaimer: {
          id: `healthcareVerificationPage.deferredDisclaimer`,
          defaultMessage: `Explore your workspace and complete onboarding first. Persona identity verification is required before you send a message.`,
          description: `Notice explaining deferred Persona verification is required before chatting`,
        },
        quorumTermsTitle: {
          id: `quorum.settingsTopic.medicalVerificationModalTitle`,
          defaultMessage: `Please agree to our terms and conditions to continue`,
          description: `Title above clinician enrollment consent checkboxes`,
        },
        quorumLicensedAttestation: {
          id: `selectQuorumPlanModal.isLicensedHealthcare`,
          defaultMessage: `I attest that I am a licensed clinician and all information provided is true and accurate.`,
          description: `Clinician attestation checkbox`,
        },
        quorumTosAgreement: {
          id: `healthcareVerificationPage.servicesAgreementConsent`,
          defaultMessage: `I have read and agree to the <agreement>OpenAI Services Agreement</agreement>.`,
          description: `Consent checkbox label with a link to the OpenAI Services Agreement`,
        },
        quorumCompleteRequiredFieldsTooltip: {
          id: `quorumBilling.completeRequiredFieldsTooltip`,
          defaultMessage: `Please agree to the Terms and Conditions.`,
          description: `Tooltip for disabled workspace creation before consent`,
        },
        quorumPrimaryCta: {
          id: `quorum.settingsTopic.getStartedCta`,
          defaultMessage: `Get Started with ChatGPT`,
          description: `Button creating the clinician workspace after consent`,
        },
        quorumPrimaryCtaLoading: {
          id: `quorum.settingsTopic.getStartedCtaLoading`,
          defaultMessage: `Hang tight! Setting up your new workspace...`,
          description: `Loading label while creating the clinician workspace`,
        },
        quorumWorkspaceCreateError: {
          id: `healthcareVerificationPage.quorumWorkspaceCreateError`,
          defaultMessage: `We couldn't create your ChatGPT for Clinicians workspace. Please try again.`,
          description: `Generic workspace creation error`,
        },
        valueTitle: {
          id: `healthcareVerificationPage.valueTitle`,
          defaultMessage: `Why we verify`,
          description: `Heading explaining why clinician verification is needed`,
        },
        valueDescription: {
          id: `healthcareVerificationPage.verificationPurpose.description`,
          defaultMessage: `We verify clinician identities to help prevent impersonation and keep access limited to verified clinicians.`,
          description: `Explanation of why we verify clinicians`,
        },
        faqTitle: {
          id: `healthcareVerificationPage.faqTitle`,
          defaultMessage: `FAQs`,
          description: `Clinician verification FAQ heading`,
        },
        verificationFaqSectionTitle: {
          id: `healthcareVerificationPage.verificationFaqSectionTitle`,
          defaultMessage: `Verification`,
          description: `Verification FAQ group heading`,
        },
        securityFaqSectionTitle: {
          id: `healthcareVerificationPage.securityFaqSectionTitle`,
          defaultMessage: `Security & Privacy`,
          description: `Security and privacy FAQ group heading`,
        },
        phiFaqSectionTitle: {
          id: `healthcareVerificationPage.phiFaqSectionTitle`,
          defaultMessage: `Protected Health Information (PHI) and HIPAA`,
          description: `PHI and HIPAA FAQ group heading`,
        },
        faq1Question: {
          id: `healthcareVerificationPage.faq1Question`,
          defaultMessage: `Who can verify?`,
          description: `FAQ question about eligibility`,
        },
        faq1Answer: {
          id: `healthcareVerificationPage.faq1Answer`,
          defaultMessage: `Verification is available to U.S.-licensed clinicians and eligible clinical professionals who need access to clinician-focused workflows. This typically includes physicians (MD/DO), nurse practitioners (NP), physician assistants (PA), psychologists, and other licensed clinicians.`,
          description: `FAQ answer about eligibility`,
        },
        faq2Question: {
          id: `healthcareVerificationPage.faq2Question`,
          defaultMessage: `Why do I need to verify?`,
          description: `FAQ question about why verification is required`,
        },
        faq2Answer: {
          id: `healthcareVerificationPage.faq2Answer`,
          defaultMessage: `Verification confirms you’re a clinician so we can unlock clinician-only workflows (diagnostic reasoning, differential diagnosis support, workup planning, note drafting, and patient counseling/after-visit summaries) inside a clinician-tailored workspace that’s designed for HIPAA-ready use, where tools and outputs are optimized for clinical practice, not general chat.`,
          description: `FAQ answer about clinician workflows enabled by verification`,
        },
        faq2AnswerFollowUp: {
          id: `healthcareVerificationPage.faq2AnswerFollowUp`,
          defaultMessage: `This workspace can also remember your medical specialty and apply it across workflows so results are more relevant to your day-to-day practice, and the citations are optimized and formatted for clinicians so it’s faster to find and use trusted sources.`,
          description: `FAQ follow-up explaining specialty and clinical citations`,
        },
        faq3Question: {
          id: `healthcareVerificationPage.faq3Question`,
          defaultMessage: `How does verification work?`,
          description: `FAQ question about verification process`,
        },
        faq3Answer: {
          id: `healthcareVerificationPage.faq3Answer`,
          defaultMessage: `You’ll complete a short identity check with Persona. Most verifications take a few minutes. You may be asked to capture:`,
          description: `FAQ introduction to Persona verification requirements`,
        },
        faq3Bullet1: {
          id: `healthcareVerificationPage.faq3Bullet1`,
          defaultMessage: `A government-issued ID, and`,
          description: `Verification requirement list item`,
        },
        faq3Bullet2: {
          id: `healthcareVerificationPage.faq3Bullet2`,
          defaultMessage: `A brief face scan to match you to your ID (fraud prevention)`,
          description: `Verification requirement list item`,
        },
        faq4Question: {
          id: `healthcareVerificationPage.faq4Question`,
          defaultMessage: `What do I need to complete verification?`,
          description: `FAQ question about verification requirements`,
        },
        faq4Answer: {
          id: `healthcareVerificationPage.faq4Answer`,
          defaultMessage: `If you prefer, you can use a QR code to switch from your computer to your phone for the camera steps. You may also need to turn off any pop-up blocker if you are completing this flow from your computer.`,
          description: `FAQ guidance about camera capture and pop-up blockers`,
        },
        faq4Item1: {
          id: `healthcareVerificationPage.faq4Item1`,
          defaultMessage: `A government-issued ID`,
          description: `Verification requirement list item`,
        },
        faq4Item2: {
          id: `healthcareVerificationPage.faq4Item2`,
          defaultMessage: `A camera (for ID capture + face scan)`,
          description: `Verification requirement list item`,
        },
        faq5Question: {
          id: `healthcareVerificationPage.faq5Question`,
          defaultMessage: `Why is a face scan required?`,
          description: `FAQ question about face scan requirement`,
        },
        faq5Answer: {
          id: `healthcareVerificationPage.faq5Answer`,
          defaultMessage: `The face scan helps confirm that the person verifying matches the ID presented. This is a common anti-fraud safeguard and helps protect clinicians and patients from identity misuse.`,
          description: `FAQ answer about face scan requirement`,
        },
        faq6Question: {
          id: `healthcareVerificationPage.faq6Question`,
          defaultMessage: `What information is my data used for?`,
          description: `FAQ question about verification data usage`,
        },
        faq6Answer: {
          id: `healthcareVerificationPage.faq6Answer`,
          defaultMessage: `The information you submit during verification is used only to confirm your identity and clinician status so we can enable verified clinician access.`,
          description: `FAQ answer about verification data usage`,
        },
        faq7Question: {
          id: `healthcareVerificationPage.faq7Question`,
          defaultMessage: `Is my chat content used to train models?`,
          description: `FAQ question about model training`,
        },
        faq7Answer: {
          id: `healthcareVerificationPage.faq7Answer`,
          defaultMessage: `No. Content in this workspace is not used to train our models.`,
          description: `FAQ answer about model training`,
        },
        faq8Question: {
          id: `healthcareVerificationPage.faq8Question`,
          defaultMessage: `Is my chat content used to improve OpenAI’s products?`,
          description: `FAQ question about product improvement`,
        },
        faq8Answer: {
          id: `healthcareVerificationPage.faq8Answer`,
          defaultMessage: `As described in its services agreement, OpenAI will not use Customer Content, such as chat content, to develop or improve its Services, including ChatGPT for Clinicians, unless the customer explicitly agrees to such use. We may run any data submitted to OpenAI’s services through automated content classifiers and safety tools, including to better understand how our services are used. The classifications created are metadata about the business data but do not contain any of the business data itself.`,
          description: `FAQ answer about product improvement and automated classification`,
        },
        faq9Question: {
          id: `healthcareVerificationPage.faq9Question`,
          defaultMessage: `How long is verification data retained?`,
          description: `FAQ question about verification data retention`,
        },
        faq9Answer: {
          id: `healthcareVerificationPage.faq9Answer`,
          defaultMessage: `Persona retains biometric data for 30 days for fraud prevention purposes and deletes it after 30 days.`,
          description: `FAQ answer about Persona biometric data retention`,
        },
        faq10Question: {
          id: `healthcareVerificationPage.faq10Question`,
          defaultMessage: `How does OpenAI ensure data security?`,
          description: `FAQ question about data security`,
        },
        faq10Answer: {
          id: `healthcareVerificationPage.faq10Answer`,
          defaultMessage: `OpenAI encrypts all data at rest (AES-256) and in transit between our customers and us and between us and our service providers (TLS 1.2+), and uses strict access controls to limit who can access data. Our security team has an on-call rotation that has 24/7/365 coverage and is paged in case of any potential security incident. We offer a Bug Bounty Program for responsible disclosure of vulnerabilities discovered on our platform and products. ChatGPT for Clinicians is built to support the same security commitments we make to our enterprise customers. We have annual security audits, including penetration testing of our common infrastructure and applications.`,
          description: `FAQ answer about encryption, access controls, and security practices`,
        },
        faq11Question: {
          id: `healthcareVerificationPage.faq11Question`,
          defaultMessage: `Who can view conversations in ChatGPT for Clinicians?`,
          description: `FAQ question about conversation access`,
        },
        faq11Answer: {
          id: `healthcareVerificationPage.faq11Answer`,
          defaultMessage: `Our access to conversations stored on our systems is limited to authorized employees that require access for engineering support, investigating potential platform abuse, and legal compliance.`,
          description: `FAQ answer about conversation access`,
        },
        faq12Question: {
          id: `healthcareVerificationPage.faq12Question`,
          defaultMessage: `What is OpenAI’s policy on data retention for ChatGPT Business?`,
          description: `FAQ question about conversation retention`,
        },
        faq12Answer: {
          id: `healthcareVerificationPage.faq12Answer`,
          defaultMessage: `You control whether your conversations are retained. Any deleted or unsaved conversations are removed from our systems within 30 days, unless we are legally required to retain them. Note that retention enables features like conversation history, and shorter retention periods may compromise product experience.`,
          description: `FAQ answer about conversation retention`,
        },
        faq13Question: {
          id: `healthcareVerificationPage.faq13Question`,
          defaultMessage: `What happens after verification?`,
          description: `FAQ question about next steps`,
        },
        faq13Answer: {
          id: `healthcareVerificationPage.faq13Answer`,
          defaultMessage: `Once verified, you can continue into ChatGPT Health and set up your secure workspace. Persona will only retain your biometric data for 30 days for fraud prevention purposes, and will delete your biometric data after 30 days.`,
          description: `FAQ answer about workspace setup after verification`,
        },
        deferredFaq13Answer: {
          id: `healthcareVerificationPage.deferredFaq13Answer`,
          defaultMessage: `You can set up your secure clinician workspace and complete onboarding first. Once Persona verifies your identity, you can start sending messages. Persona retains biometric data for 30 days for fraud prevention and then deletes it.`,
          description: `FAQ answer about deferred verification and workspace onboarding`,
        },
        faq14Question: {
          id: `healthcareVerificationPage.faq14Question`,
          defaultMessage: `Can I use ChatGPT for Clinicians with Protected Health Information (PHI)?`,
          description: `FAQ question about PHI usage`,
        },
        faq14Answer: {
          id: `healthcareVerificationPage.faq14Answer`,
          defaultMessage: `This product is designed to be helpful for many clinician use cases without the need for entering PHI. Do not share PHI unless you have a HIPAA Business Associate Agreement (BAA) and use this product in compliance with applicable law. To enter into a BAA with OpenAI, create a ChatGPT for Clinicians account and then visit the <settingsGroup>Agreements section under <settingsLink>Settings</settingsLink>.</settingsGroup>`,
          description: `FAQ answer about PHI usage with a link to settings`,
        },
        faq15Question: {
          id: `healthcareVerificationPage.faq15Question`,
          defaultMessage: `Can I sign one BAA that covers multiple users at my clinic?`,
          description: `FAQ question about BAA coverage for multiple users`,
        },
        faq15Answer: {
          id: `healthcareVerificationPage.faq15Answer`,
          defaultMessage: `ChatGPT for Clinicians is designed for individual use and does not require the use of Protected Health Information (PHI). PHI should only be shared when you have a BAA. We offer individuals authorized by their practice the option to sign a BAA for PHI shared through their individual account. Each account that wants to use ChatGPT for Clinicians with PHI should have a BAA. To enter into a BAA with OpenAI, create a ChatGPT for Clinicians account and then visit the <settingsGroup>Agreements section under <settingsLink>Settings</settingsLink>.</settingsGroup>`,
          description: `FAQ answer about individual BAA coverage with a settings link`,
        },
        faq15AnswerEnterprise: {
          id: `healthcareVerificationPage.faq15AnswerEnterprise`,
          defaultMessage: `If you are looking to sign a BAA that covers multiple users, we recommend ChatGPT for Healthcare, our enterprise offering designed to support team-based use and the broader compliance needs of healthcare organizations.`,
          description: `FAQ answer recommending enterprise healthcare for multiple users`,
        },
        expandAll: {
          id: `healthcareVerificationPage.expandAll`,
          defaultMessage: `Expand all`,
          description: `Expand all FAQs button`,
        },
        collapseAll: {
          id: `healthcareVerificationPage.collapseAll`,
          defaultMessage: `Collapse all`,
          description: `Collapse all FAQs button`,
        },
      })));
  }))();
}
export { r as n, i as t };
//# sourceMappingURL=messages-e40b97c4f8f8.js.map
