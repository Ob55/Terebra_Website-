import SEO from '../components/SEO'

export default function Terms() {
  return (
    <>
      <SEO title="Terms of Service" path="/terms" description="Terms of service for the TereBra website and online shop." />

      <section className="wrap" style={{ maxWidth: '720px' }}>
        <h1>Terms of Service</h1>
        <p style={{ color: 'var(--grey)', marginBottom: '32px' }}>Last updated: December 2026</p>

        <h3>Overview</h3>
        <p>These terms govern your use of the TereBra website (terebra.africa) and our online shop. By using this website, you agree to these terms.</p>

        <h3 style={{ marginTop: '32px' }}>Products and orders</h3>
        <p>All products are subject to availability. Prices are in Kenya Shillings (KES) and are inclusive of applicable taxes. We reserve the right to update prices without prior notice.</p>
        <p style={{ marginTop: '12px' }}>Once an order is placed and paid for via M-Pesa, it is considered confirmed. For pickup orders, we will notify you when your order is ready. For delivery orders, we will confirm delivery timelines.</p>

        <h3 style={{ marginTop: '32px' }}>Herbal tea products</h3>
        <p>Our herbal teas are traditional wellness products. They are not medicines and are not intended to diagnose, treat, cure or prevent any disease. Consult your healthcare provider before use if you are pregnant, nursing or on medication.</p>

        <h3 style={{ marginTop: '32px' }}>Payments</h3>
        <p>We accept payments via M-Pesa (STK Push and Paybill). Payment is processed by Safaricom's Daraja platform. M-Pesa terms and conditions apply.</p>

        <h3 style={{ marginTop: '32px' }}>Consultation and wellness bookings</h3>
        <p>Consultation requests and wellness activity registrations are subject to availability and confirmation by our team. Submitting a request does not guarantee a booking until confirmed.</p>

        <h3 style={{ marginTop: '32px' }}>Intellectual property</h3>
        <p>All content on this website, including text, images, logos and design, is the property of TereBra Ltd and protected by applicable intellectual property laws.</p>

        <h3 style={{ marginTop: '32px' }}>Limitation of liability</h3>
        <p>TereBra Ltd provides this website and its services on an "as is" basis. We are not liable for any indirect, incidental or consequential damages arising from use of the website or products.</p>

        <h3 style={{ marginTop: '32px' }}>Governing law</h3>
        <p>These terms are governed by the laws of Kenya. Any disputes shall be resolved through the courts of Kenya.</p>

        <h3 style={{ marginTop: '32px' }}>Contact</h3>
        <p>For questions about these terms: info@terebra.africa</p>
      </section>
    </>
  )
}
