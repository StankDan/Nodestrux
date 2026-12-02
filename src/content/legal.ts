import { site } from "../config/site";
import type { Content } from "./types";

const n = site.name;
const { entity, address, jurisdiction } = site.legal;

export const legal: Content["legal"] = {
  updatedLabel: "Last updated",
  updated: "1 December 2026",
  terms: {
    hero: {
      eyebrow: "Legal",
      title: "Terms of Service",
      lead: `These terms govern your use of the ${n} website. Please read them before using the site.`,
    },
    sections: [
      {
        title: "1. Scope",
        paragraphs: [
          `This website is operated by ${entity}, ${address} ("${n}", "we", "us"). By accessing or using the website you agree to these terms.`,
          "Software development, consulting and other professional services are provided exclusively under a separate written agreement. These terms do not govern such services.",
        ],
      },
      {
        title: "2. Website content",
        paragraphs: [
          "The content on this website is provided for general information only. It does not constitute an offer, professional advice or a guarantee of any particular result.",
          "We take care to keep the content accurate and up to date, but we give no warranty as to its completeness, accuracy or availability. We may change or remove content at any time without notice.",
        ],
      },
      {
        title: "3. Intellectual property",
        paragraphs: [
          `All texts, graphics, the ${n} name and logo, and the design of this website are owned by us or our licensors and are protected by copyright and trademark law. You may view and print pages for your own, non-commercial use. Any other reproduction, distribution or modification requires our prior written consent.`,
        ],
      },
      {
        title: "4. Third-party trademarks",
        paragraphs: [
          "Product names and logos of third-party platforms and technologies shown on this website (for example ERP, CRM, search and cloud platforms) are trademarks of their respective owners. They are used solely to describe technologies we work with and do not imply endorsement by, or partnership with, those owners.",
        ],
      },
      {
        title: "5. Acceptable use",
        paragraphs: ["When using this website you must not:"],
        items: [
          "use it in any way that breaches applicable law;",
          "attempt to gain unauthorized access to the website, its servers or related systems;",
          "interfere with its operation, for example through malicious code, automated mass requests or load testing;",
          "submit false, misleading or unlawful information through the contact form.",
        ],
      },
      {
        title: "6. Inquiries",
        paragraphs: [
          "Sending an inquiry through the website does not create a contract or any obligation for either party. A contract is only formed when both parties sign a separate written agreement.",
        ],
      },
      {
        title: "7. Links to other websites",
        paragraphs: [
          "This website may contain links to external websites. We have no control over their content and accept no responsibility for it. The respective provider is solely responsible for the content of linked pages.",
        ],
      },
      {
        title: "8. Liability",
        paragraphs: [
          "Use of this website is at your own risk. To the extent permitted by law, we are not liable for damages arising from the use of, or inability to use, this website or its content.",
          "Nothing in these terms limits liability for intent or gross negligence, for injury to life, body or health, or any other liability that cannot be limited or excluded under applicable law.",
        ],
      },
      {
        title: "9. Governing law",
        paragraphs: [
          `These terms are governed by the laws of ${jurisdiction}. Mandatory consumer protection rules of your country of residence remain unaffected.`,
        ],
      },
      {
        title: "10. Changes and contact",
        paragraphs: [
          "We may update these terms from time to time. The version published on this page at the time of your visit applies.",
          `If you have questions about these terms, contact us through the contact form at ${site.url}/contact/.`,
        ],
      },
    ],
  },
  privacy: {
    hero: {
      eyebrow: "Legal",
      title: "Privacy Policy",
      lead: "How we collect, use and protect personal data when you visit our website or get in touch with us.",
    },
    sections: [
      {
        title: "1. Controller",
        paragraphs: [
          `The controller responsible for processing personal data on this website within the meaning of the EU General Data Protection Regulation (GDPR) is ${entity}, ${address}. You can reach us through the contact form at ${site.url}/contact/.`,
        ],
      },
      {
        title: "2. Data we process",
        paragraphs: ["We only process personal data that is needed to run this website and to answer your inquiries:"],
        items: [
          "Server log data: when you visit the website, our hosting provider automatically records technical data such as IP address, date and time of access, requested page, referrer, browser type and operating system.",
          "Contact form: name, email address, company (optional), area of interest, timeline and your message.",
          "Email correspondence: the content of emails you send us and the contact details they contain.",
          "Spam check on the contact page: Google reCAPTCHA processes technical data such as your IP address, browser and device information and how you interact with the checkbox (see section 4).",
        ],
      },
      {
        title: "3. Purposes and legal bases",
        paragraphs: [],
        items: [
          "Providing a secure, functioning website (server logs) - our legitimate interest under Art. 6(1)(f) GDPR.",
          "Answering your inquiry and preparing a possible engagement - Art. 6(1)(b) GDPR (steps prior to a contract) and Art. 6(1)(f) GDPR (legitimate interest in responding to business inquiries).",
          "Protecting the contact form against spam and automated abuse (Google reCAPTCHA) - our legitimate interest under Art. 6(1)(f) GDPR.",
          "Complying with legal obligations, for example retention duties - Art. 6(1)(c) GDPR.",
        ],
      },
      {
        title: "4. Analytics and tracking",
        paragraphs: [
          "This website does not use analytics, advertising or tracking tools, and does not build user profiles. Fonts are served from our own server, so no data is sent to font providers when you load a page. Details are in our Cookie Policy.",
          "The one external service is Google reCAPTCHA (v2), which we load only on the contact page to protect the form against spam. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. reCAPTCHA analyzes technical data such as your IP address, browser and device information and your interaction with the checkbox, and may set cookies. Data may be transferred to Google LLC in the USA, which is certified under the EU-US Data Privacy Framework. Google's privacy policy: https://policies.google.com/privacy.",
        ],
      },
      {
        title: "5. Recipients",
        paragraphs: [
          "We do not sell personal data. We share it only with service providers that help us operate the website and handle communication - such as our hosting provider and our email and form-processing providers. They act as processors on our behalf under data processing agreements (Art. 28 GDPR) and may use the data only according to our instructions.",
        ],
      },
      {
        title: "6. Transfers outside the EEA",
        paragraphs: [
          "If a service provider processes data outside the European Economic Area, we ensure an adequate level of protection - for example an adequacy decision of the European Commission or the EU Standard Contractual Clauses.",
        ],
      },
      {
        title: "7. Retention",
        paragraphs: [
          "Server logs are kept only as long as needed for security and operation and are then deleted. Inquiries are deleted once they have been fully dealt with and no further contact is expected, unless they lead to a contract or statutory retention periods require longer storage.",
        ],
      },
      {
        title: "8. Your rights",
        paragraphs: ["Under the GDPR you have the right to:"],
        items: [
          "access the personal data we hold about you (Art. 15);",
          "have inaccurate data corrected (Art. 16);",
          "have your data erased (Art. 17) or its processing restricted (Art. 18);",
          "receive your data in a portable format (Art. 20);",
          "object to processing based on legitimate interests (Art. 21);",
          "withdraw any consent you have given, with effect for the future (Art. 7(3));",
          "lodge a complaint with a data protection supervisory authority (Art. 77).",
        ],
      },
      {
        title: "9. Security",
        paragraphs: [
          "This website is served exclusively over an encrypted HTTPS connection. We apply appropriate technical and organizational measures to protect personal data against loss, misuse and unauthorized access.",
        ],
      },
      {
        title: "10. Changes and contact",
        paragraphs: [
          "We may update this policy when our website or the law changes. The version published on this page applies.",
          `To exercise your rights or ask a question about data protection, contact us through the contact form at ${site.url}/contact/.`,
        ],
      },
    ],
  },
  cookies: {
    hero: {
      eyebrow: "Legal",
      title: "Cookie Policy",
      lead: "Which cookies and similar technologies this website uses - and, just as importantly, which it does not.",
    },
    sections: [
      {
        title: "1. What cookies are",
        paragraphs: [
          "Cookies are small text files that a website stores in your browser. Similar technologies include local storage and tracking pixels. They can be strictly necessary for a site to work, or used for analytics, personalization and advertising.",
        ],
      },
      {
        title: "2. Our approach",
        paragraphs: ["We keep this website free of tracking. In particular, it does not use:"],
        items: [
          "analytics or statistics tools;",
          "advertising, retargeting or social media pixels;",
          "embedded third-party content such as videos, maps or social feeds;",
          "fonts or scripts loaded from external providers - the only exception is the spam check on the contact page (see section 5);",
          "cookies, local storage or similar technologies to recognize or track you across visits.",
        ],
      },
      {
        title: "3. Strictly necessary cookies",
        paragraphs: [
          "Our hosting provider may set short-lived technical cookies that are strictly necessary to deliver the website securely, for example for load balancing or protection against attacks. These cookies do not identify you, are not used for tracking and do not require consent.",
        ],
      },
      {
        title: "4. Your display preference",
        paragraphs: [
          "If you switch between light and dark mode, your choice is saved in your browser’s local storage under the key “theme”, so the site looks the same on your next visit. It stays on your device, is never sent to us or anyone else, and contains nothing that identifies you. You can remove it at any time by clearing this site’s data in your browser. Because it only serves a function you actively requested, it does not require consent.",
        ],
      },
      {
        title: "5. Spam protection on the contact page",
        paragraphs: [
          "The only third-party technology on this website is the spam check on the contact form, Google reCAPTCHA. It may set cookies (for example _GRECAPTCHA) to tell people from bots. It loads only on the contact page. Details are in section 4 of our Privacy Policy.",
        ],
      },
      {
        title: "6. Managing cookies",
        paragraphs: [
          "You can view, block and delete cookies at any time in your browser settings. Blocking strictly necessary cookies may affect how the website works.",
        ],
      },
      {
        title: "7. Contact",
        paragraphs: [
          `More about how we handle personal data is in our Privacy Policy. Questions? Contact us through the contact form at ${site.url}/contact/.`,
        ],
      },
    ],
  },
};
