// The privacy policy text, kept as data so the /privacy page and the Word copy
// shared with the team come from one source. Current text: TereBra Privacy
// Policy v1.1, approved by the Terebra CTO, 14 December 2026.
//
// Covers this website's two enquiry forms (delivered by Formspree), hosting on
// Vercel, email on Google Workspace, WhatsApp, and the TereBra Botanicals
// online shop (a separate site) with M-Pesa Express payments via Safaricom.
// If any of that changes, update this file and the Word copy together.
//
// Each section body is a list of paragraphs (strings) and bullet lists
// ({ list: [...] }). A list item is either a string or
// { lead, text, list }: `lead` is shown in bold before `text`, and `list`
// is a nested bullet list.
import { ADDRESS, COMPANY_NUMBER, EMAIL, LEGAL_NAME, PHONE } from './site.js'

export const PRIVACY_UPDATED = '14 December 2026'
export const PRIVACY_VERSION = '1.1'

export const privacyIntro =
  `This policy explains what personal data ${LEGAL_NAME} collects through this website, its online shop and when you contact us, why we collect it, who we share it with, how long we keep it and the rights you hold under Kenya’s Data Protection Act, 2019 and the Data Protection (General) Regulations, 2021.`

const addressLine = `${ADDRESS.street}, ${ADDRESS.locality} (${ADDRESS.postal}), Kenya`

export const privacySections = [
  {
    heading: 'Who we are',
    body: [
      `${LEGAL_NAME} (company number ${COMPANY_NUMBER}), trading as TereBra, of ${addressLine}, is the data controller for the personal data described in this policy. We have applied to the Office of the Data Protection Commissioner to register as a data controller and will publish our registration number here once it is issued.`,
      'TereBra works through three brands. They are TereBra AgriServices (land restoration, nurseries and consultancy), Uzima Farm Shops, and TereBra Botanicals (teas and herbal products).',
      `For any question about this policy, or to exercise your rights, contact us at ${EMAIL} or on ${PHONE}.`,
    ],
  },
  {
    heading: 'What this policy covers',
    body: [
      'This policy covers personal data we receive in the ways listed here.',
      {
        list: [
          'Through this website, its forms and its online shop.',
          'When you pay for an order by M-Pesa.',
          'When you contact us directly by email, phone or WhatsApp about a restoration project, partnership, consultancy, our products, research or media.',
        ],
      },
      'Purchases made in person at an Uzima Farm Shop and our Knowledge Keepers work fall outside this policy (see “Indigenous knowledge” below).',
    ],
  },
  {
    heading: 'What we collect',
    body: [
      'We collect only what you choose to give us and what we need to complete your order. Depending on how you reach us, that is the data listed here.',
      {
        list: [
          { lead: 'Contact form.', text: ' Your name, email address, organisation (optional), phone or WhatsApp number (optional), the type of enquiry you select and your message.' },
          { lead: 'Consultation form.', text: ' Your name, email address, phone or WhatsApp number (optional), the service you want to discuss, where your land is (optional) and anything else you tell us about it.' },
          { lead: 'Shop orders.', text: ' Your name, the phone number you pay with, your email address, your delivery address or pick-up point, the items you order and the amount due.' },
          { lead: 'M-Pesa payments.', text: ' The payment details M-Pesa returns to us, namely the M-Pesa receipt number, amount, date and time, the paying phone number and whether the payment succeeded. We never see or store your M-Pesa PIN. You enter it only on your own phone.' },
          { lead: 'Waitlist.', text: ' Your name and email address, if you ask to hear when TereBra Botanicals products become available.' },
          { lead: 'Your consent.', text: ' A record of when you ticked a consent box on one of our forms.' },
          { lead: 'Email, phone and WhatsApp.', text: ' Your contact details and whatever you share with us in the conversation.' },
          { lead: 'Technical data.', text: ' The standard request logs (such as IP address, browser type and the page requested) that our hosting provider keeps for security and reliability.' },
        ],
      },
      'We do not buy personal data. We do not ask for sensitive personal data (such as health, ethnic or religious information) through this website, so please do not send it to us unless we ask for it.',
    ],
  },
  {
    heading: 'How we use it, and our lawful basis',
    body: [
      'The Data Protection Act requires a lawful basis for each use of your data. These are our uses and the basis for each.',
      {
        list: [
          { lead: 'Answer your enquiry', text: ' and pass it to the right team (restoration, partnerships, consultancy, products, research or media). The basis is your consent when you submit a form, and our legitimate interest in responding to people who contact us.' },
          { lead: 'Arrange a consultation or site visit', text: ' you have asked for and prepare for it. The basis is steps you ask us to take before entering into a contract.' },
          { lead: 'Process and deliver shop orders', text: ', send you the M-Pesa payment prompt, confirm payment, and handle returns and refunds. The basis is performance of our contract with you.' },
          { lead: 'Keep you on the TereBra Botanicals waitlist', text: ' and tell you when products become available. The basis is your consent, which you can withdraw at any time.' },
          { lead: 'Keep business, tax and accounting records', text: ', including tax invoices that the Kenya Revenue Authority requires. The basis is legal obligation.' },
          { lead: 'Keep this website and our payments secure', text: ', and detect fraud or misuse. The basis is our legitimate interest in protecting our customers and our business.' },
        ],
      },
      'We do not make decisions about you by automated means alone, and we do not profile you. We send marketing only to people who have asked for it, and every marketing message tells you how to opt out.',
    ],
  },
  {
    heading: 'Cookies and tracking',
    body: [
      'This website runs no analytics, advertising or tracking scripts. Our shop may store the contents of your basket in your browser while you shop. That storage is strictly necessary for the shop to work, does not identify you and clears when your session ends. If we ever add analytics or other non-essential cookies, we will update this policy first and ask for your consent.',
    ],
  },
  {
    heading: 'Who we share it with',
    body: [
      'We share personal data only where we need to, and only with those listed here.',
      {
        list: [
          {
            lead: 'Service providers that process data for us',
            text: ', under written contracts that require them to keep it confidential and secure and to use it only on our instructions. They are listed here.',
            list: [
              'Formspree, which delivers the forms you submit on this website to our inbox.',
              'Vercel Inc., which hosts this website and keeps its request logs.',
              'Google LLC (Google Workspace), which hosts our email.',
              'Safaricom PLC, through its M-Pesa Express (Daraja) service, which sends the M-Pesa payment prompt to your phone and confirms the result to us.',
              'The courier or rider who delivers your order, who receives only your name, phone number and delivery address.',
            ],
          },
          { lead: 'Organisations that act under their own privacy policies.', text: ' Safaricom PLC, for your own M-Pesa account, KCB Bank Kenya, which receives our payment settlements, and WhatsApp (Meta), if you choose to chat with us on WhatsApp.' },
          { lead: 'Authorities and advisers.', text: ' The Kenya Revenue Authority, courts, regulators or law enforcement where the law requires it, and our professional advisers, who owe us a duty of confidentiality.' },
          { lead: 'A buyer or successor.', text: ' If we reorganise, merge or sell part of our business, the new owner, who must protect your data as this policy describes.' },
        ],
      },
      'Links to other websites, such as Google Maps for directions to our office, take you to services with their own privacy policies. We do not sell personal data or share it with anyone for their own marketing.',
    ],
  },
  {
    heading: 'Transfers outside Kenya',
    body: [
      'Formspree, Vercel, Google and WhatsApp store or process data outside Kenya, including in the United States. We transfer data abroad only as sections 48 to 50 of the Data Protection Act and Part VI of the Data Protection (General) Regulations allow, and we rely on each provider’s data processing terms and security commitments as appropriate safeguards. You can ask us for details of these safeguards.',
    ],
  },
  {
    heading: 'How long we keep it',
    body: [
      {
        list: [
          { lead: 'Enquiries that do not lead to an engagement.', text: ' Deleted 24 months after our last contact with you.' },
          { lead: 'Waitlist details.', text: ' Kept until we have told you that products are available, or until you ask to be removed, whichever comes first.' },
          { lead: 'Shop orders and payment records.', text: ' Kept for at least five years, as the Tax Procedures Act requires for tax records.' },
          { lead: 'Client engagements.', text: ' Kept for as long as the relationship lasts and for five years afterwards, to meet our tax and company-law obligations.' },
          { lead: 'Consent records.', text: ' Kept for as long as we hold the data the consent covers.' },
          { lead: 'Website request logs.', text: ' Kept for no more than 30 days.' },
        ],
      },
      'When a retention period ends, we delete the data or anonymise it so that it no longer identifies you.',
    ],
  },
  {
    heading: 'How we protect it',
    body: [
      'This website runs only over HTTPS and uses a strict content security policy. Our forms include spam protection, and only TereBra staff who need your details to serve you can see them. Payments run through M-Pesa, so your PIN never reaches us. No system is perfectly secure. If a breach puts your data at risk, we will notify the Data Protection Commissioner within 72 hours of becoming aware of it and tell you without undue delay where the Act requires.',
    ],
  },
  {
    heading: 'Your rights',
    body: [
      'Under the Data Protection Act, 2019 you have each of the rights listed here.',
      {
        list: [
          'Be told how we use your personal data, as this policy does.',
          'Get a copy of the personal data we hold about you.',
          'Have data that is wrong or incomplete corrected.',
          'Have your data deleted.',
          'Object to, or restrict, how we use it.',
          'Receive your data in a portable form.',
          'Not be subject to a decision based only on automated processing.',
          'Withdraw your consent at any time. Withdrawal does not affect anything we did before you withdrew it.',
        ],
      },
      `To use any of these rights, write to ${EMAIL} or call ${PHONE}. We may ask you to confirm your identity first. We respond free of charge and within the timelines in the Data Protection (General) Regulations, 2021. These are 7 days for a copy of your data, 14 days to correct, delete, restrict or stop using it, and 30 days for a portable copy. If we cannot meet a request, we will tell you why.`,
      'If you are unhappy with how we have handled your data, you may complain to the Office of the Data Protection Commissioner, Kenya (www.odpc.go.ke).',
    ],
  },
  {
    heading: 'Children',
    body: [
      'This website and our shop are meant for adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has sent us their details, contact us and we will delete them.',
    ],
  },
  {
    heading: 'Indigenous knowledge',
    body: [
      'Our Knowledge Keepers work gathers knowledge that elders and communities share with us only with their free, prior and informed consent, under separate agreements that set out how that knowledge is held and used. This website does not collect that knowledge, and this policy does not cover it.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'When this policy changes, we will update the date at the top. Where a change is significant, we will also tell anyone whose data we hold before it takes effect.',
    ],
  },
  {
    heading: 'Contact us',
    body: [
      `${LEGAL_NAME}, ${addressLine}.`,
      `Email ${EMAIL}. Phone and WhatsApp ${PHONE} (Monday to Friday, 8am to 5pm EAT).`,
    ],
  },
]
