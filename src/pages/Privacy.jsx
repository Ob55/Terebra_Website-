import SEO from '../components/SEO'

export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy" path="/privacy" description="TereBra's privacy policy covering data collection, storage and your rights under the Kenya Data Protection Act 2019." />

      <section className="wrap" style={{ maxWidth: '720px' }}>
        <h1>Privacy Policy</h1>
        <p style={{ color: 'var(--grey)', marginBottom: '32px' }}>Last updated: December 2026</p>

        <h3>Who we are</h3>
        <p>TereBra Ltd operates the website terebra.africa and the associated online shop. Our registered office is in Nairobi, Kenya.</p>

        <h3 style={{ marginTop: '32px' }}>What we collect</h3>
        <p>When you place an order, book a consultation, register for an activity or contact us, we collect the information you provide: name, email address, phone number, delivery address and your message or order details.</p>
        <p style={{ marginTop: '12px' }}>For M-Pesa payments, your phone number is shared with Safaricom to process the STK Push prompt. We store the M-Pesa receipt number for order reconciliation.</p>

        <h3 style={{ marginTop: '32px' }}>How we use your data</h3>
        <ul style={{ paddingLeft: '20px', marginTop: '8px', color: 'var(--charcoal)' }}>
          <li>Process and fulfil your orders</li>
          <li>Respond to your enquiries and consultation requests</li>
          <li>Send order confirmations and receipts by email</li>
          <li>Register you for wellness activities and courses</li>
          <li>Improve our services and website</li>
        </ul>
        <p style={{ marginTop: '12px' }}>We do not sell or share your personal data with third parties for marketing purposes.</p>

        <h3 style={{ marginTop: '32px' }}>Data storage and security</h3>
        <p>Your data is stored securely on servers managed by our technology partners. We use HTTPS encryption for all data in transit and follow industry-standard security practices for data at rest.</p>

        <h3 style={{ marginTop: '32px' }}>Your rights</h3>
        <p>Under the Kenya Data Protection Act, 2019, you have the right to access, correct or request deletion of your personal data. Contact us at info@terebra.africa to exercise these rights.</p>

        <h3 style={{ marginTop: '32px' }}>Cookies</h3>
        <p>This website uses essential cookies only (cart state stored in your browser's local storage). We do not use tracking cookies or third-party analytics.</p>

        <h3 style={{ marginTop: '32px' }}>Contact</h3>
        <p>For privacy-related enquiries: info@terebra.africa</p>
      </section>
    </>
  )
}
