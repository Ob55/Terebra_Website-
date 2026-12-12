// The privacy policy text, kept as data so the /privacy page and the Word copy
// shared with the team come from one source.
//
// Describes what this website actually does: two enquiry forms delivered by
// Formspree, a WhatsApp link, hosting on Vercel, no cookies, no analytics.
// If any of that changes, update this file. A Kenyan data-protection
// practitioner should review the text.
//
// Each section body is a list of paragraphs (strings) and bullet lists
// ({ list: [...] }).
import { ADDRESS, COMPANY_NUMBER, EMAIL, LEGAL_NAME, PHONE } from './site.js'

export const PRIVACY_UPDATED = '12 December 2026'
export const PRIVACY_VERSION = '1.0'

export const privacyIntro =
  `This policy explains what ${LEGAL_NAME} collects through this website and when you contact us, why we collect it, who we share it with, how long we keep it and the rights you hold under Kenya’s Data Protection Act, 2019.`

const addressLine = `${ADDRESS.street}, ${ADDRESS.locality} (${ADDRESS.postal}), Kenya`

export const privacySections = [
  {
    heading: 'Who we are',
    body: [
      `${LEGAL_NAME} (company number ${COMPANY_NUMBER}), trading as TereBra, of ${addressLine}, is the data controller for the personal data described in this policy. TereBra works through three brands: TereBra AgriServices (land restoration, nurseries and consultancy), TereBra Botanicals (teas and herbal products) and Uzima Farm Shops.`,
      `For any question about this policy, or to exercise your rights, contact us at ${EMAIL} or on ${PHONE}.`,
    ],
  },
  {
    heading: 'What this policy covers',
    body: [
      'This policy covers personal data we receive through this website and its forms, and when you contact us directly by email, phone or WhatsApp about a restoration project, partnership, consultancy, our products, research or media.',
    ],
  },
  {
    heading: 'What we collect',
    body: [
      'We only collect what you choose to give us. Depending on how you reach us, that is:',
      {
        list: [
          'Contact form: your name, email address, organisation (optional), phone or WhatsApp number (optional), the type of enquiry you select and your message.',
          'Consultation form: your name, email address, phone or WhatsApp number (optional), the service you want to discuss, where your land is (optional) and anything else you tell us about it.',
          'Your consent: a record that you ticked the consent box when you submitted a form.',
          'Email, phone and WhatsApp: your contact details and whatever you share with us in the conversation.',
          'Technical data: the standard request logs (such as IP address, browser type and the page requested) kept by our hosting provider for security and reliability.',
        ],
      },
      'We do not buy personal data, and we do not ask for special categories of personal data (such as health, ethnic or religious information) through this website. Please do not send us such information unless we ask for it.',
    ],
  },
  {
    heading: 'How we use it, and why',
    body: [
      'We use your personal data to:',
      {
        list: [
          'reply to your enquiry and send it to the right team (restoration, partnerships, consultancy, products, research or media);',
          'arrange a consultation or site visit when you have asked for one, and prepare for it;',
          'add you to the TereBra Botanicals waitlist if you asked to join it, and tell you when the shop opens;',
          'keep a record of our engagement with you and meet our legal, tax and accounting obligations;',
          'keep this website secure and working.',
        ],
      },
      'Our lawful basis is the consent you give when you submit a form, our legitimate interest in responding to and following up business enquiries, and, where you become a client, the steps needed to enter into and perform a contract with you. We do not use your data for automated decision-making or profiling, and we do not send you marketing you have not asked for.',
    ],
  },
  {
    heading: 'Cookies and tracking',
    body: [
      'This website sets no cookies and runs no analytics, advertising or tracking scripts. If that ever changes, we will update this policy first and ask for your consent where the law requires it.',
    ],
  },
  {
    heading: 'Who we share it with',
    body: [
      'We share personal data only with service providers that process it on our behalf and under our instructions:',
      {
        list: [
          'Formspree, which delivers the forms you submit on this website to our inbox;',
          'Vercel Inc., which hosts this website and keeps its request logs;',
          'WhatsApp (Meta), only if you choose to chat with us on WhatsApp. Your messages are then also covered by WhatsApp’s own privacy policy.',
        ],
      },
      'Links to other websites, such as Google Maps for directions to our office, take you to services with their own privacy policies.',
      'We do not sell personal data or share it with anyone for their marketing. We disclose it to others only where the law requires it, or where a professional adviser needs it to act for us under a duty of confidentiality.',
    ],
  },
  {
    heading: 'Transfers outside Kenya',
    body: [
      'Some of the providers named above store or process data outside Kenya. Where that happens, we rely on the safeguards set out in sections 48 to 50 of the Data Protection Act, 2019, including the provider’s own security and data-protection commitments.',
    ],
  },
  {
    heading: 'How long we keep it',
    body: [
      {
        list: [
          'Enquiries that do not lead to an engagement are deleted 24 months after our last contact with you.',
          'Waitlist details are kept until the TereBra Botanicals shop opens and we have told you, or until you ask to be removed, whichever is sooner.',
          'Where an engagement follows, we keep the record for as long as the relationship lasts and afterwards for the period required by Kenyan tax and company law.',
        ],
      },
    ],
  },
  {
    heading: 'How we protect it',
    body: [
      'This website is served only over HTTPS and uses a strict content security policy. Our forms include spam protection, and only the TereBra staff who need your enquiry to answer it can see it. No system is perfectly secure, but if a breach affecting your data occurs we will notify the Data Protection Commissioner and, where required, you, as the Act requires.',
    ],
  },
  {
    heading: 'Your rights',
    body: [
      'Under the Data Protection Act, 2019 you have the right to:',
      {
        list: [
          'be told how your personal data is used, as this policy does;',
          'ask for a copy of the personal data we hold about you;',
          'ask us to correct data that is wrong or incomplete;',
          'ask us to delete your data;',
          'object to, or ask us to restrict, how we use it;',
          'ask for your data in a portable form;',
          'withdraw your consent at any time, without affecting what we did before you withdrew it.',
        ],
      },
      `To use any of these rights, write to ${EMAIL} or call ${PHONE}. We may ask you to confirm your identity, and we will respond within the timelines the Act sets. If you are unhappy with how we have handled your data, you may complain to the Office of the Data Protection Commissioner, Kenya (www.odpc.go.ke).`,
    ],
  },
  {
    heading: 'Children',
    body: [
      'This website is meant for adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has sent us their details, contact us and we will delete them.',
    ],
  },
  {
    heading: 'Indigenous knowledge',
    body: [
      'Knowledge that elders and communities share with our Knowledge Keepers work is gathered only with their free, prior and informed consent, under separate agreements. It is not collected through this website and is not covered by this policy.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'If this policy changes, we will update the date at the top. Where the change is significant, we will also tell anyone whose data we hold.',
    ],
  },
  {
    heading: 'Contact us',
    body: [
      `${LEGAL_NAME}, ${addressLine}.`,
      `Email: ${EMAIL}. Phone and WhatsApp: ${PHONE} (Monday to Friday, 8am to 5pm EAT).`,
    ],
  },
]
