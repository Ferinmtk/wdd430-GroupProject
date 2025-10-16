import Head from 'next/head';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer'; // optional if you have one

export default function TermsPage() {
  const lastUpdated = new Date('2025-09-01').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  });

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Head>
        <title>Terms & Conditions | Handcrafted Haven</title>
        <meta
          name="description"
          content="Read the terms and conditions for using Handcrafted Haven — the online marketplace for handmade goods."
        />
        <meta name="robots" content="index, follow" />
      </Head>

      {/* Navigation */}
      <Navigation />

      {/* Breadcrumb */}
      <nav className="bg-gray-50 py-3 px-6 text-sm" aria-label="breadcrumb">
        <a href="/" className="text-indigo-600 hover:underline">
          Home
        </a>{' '}
        / Terms & Conditions
      </nav>

      {/* Hero Section */}
      <div className="relative bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Terms & Conditions
            </h1>
            <p className="text-xl text-gray-300">Last updated: {lastUpdated}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">

            {/* 1. Acceptance of Terms */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-600 mb-4">
                By accessing and using Handcrafted Haven ("the Platform"), you
                accept and agree to be bound by the terms and provisions of this
                agreement. If you do not agree, please do not use this service.
              </p>
            </section>

            {/* 2. Use License */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. Use License
              </h2>
              <p className="text-gray-600 mb-4">
                Permission is granted to temporarily download one copy of the
                materials on Handcrafted Haven for personal, non-commercial
                transitory viewing only. This is a license, not a transfer of
                title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or public display</li>
                <li>Attempt to reverse engineer any software on the website</li>
                <li>Remove copyright or proprietary notations from the materials</li>
              </ul>
            </section>

            {/* 3. User Accounts */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. User Accounts
              </h2>
              <p className="text-gray-600 mb-4">
                When you create an account with us, you must provide information
                that is accurate and current at all times. You are responsible
                for safeguarding your password and all activities under your
                account.
              </p>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Seller Accounts
              </h3>
              <p className="text-gray-600 mb-4">
                Sellers must provide accurate business information and ensure
                all products listed are genuinely handmade. Misrepresentation
                may result in account suspension or termination.
              </p>
            </section>

            {/* 4. Product Listings and Sales */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Product Listings and Sales
              </h2>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Seller Responsibilities
              </h3>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Ensure all products are genuinely handmade</li>
                <li>Provide accurate product descriptions and images</li>
                <li>Honor pricing and availability as listed</li>
                <li>Ship products within stated timeframes</li>
                <li>Respond to customer inquiries promptly</li>
              </ul>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Buyer Responsibilities
              </h3>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Provide accurate shipping and payment information</li>
                <li>Communicate respectfully with sellers</li>
                <li>Leave honest and fair reviews</li>
                <li>Report any issues promptly</li>
              </ul>
            </section>

            {/* 5. Payment and Fees */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Payment and Fees
              </h2>
              <p className="text-gray-600 mb-4">
                Handcrafted Haven facilitates transactions between buyers and
                sellers. Transaction or listing fees may apply as outlined in
                our fee schedule.
              </p>
              <p className="text-gray-600 mb-4">
                All payments are processed securely through our payment
                partners. We do not store credit card information on our
                servers.
              </p>
            </section>

            {/* 6. Returns and Refunds */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Returns and Refunds
              </h2>
              <p className="text-gray-600 mb-4">
                Returns are accepted within 30 days for most items. Custom or
                personalized items may have different policies as specified by
                the seller.
              </p>
              <p className="text-gray-600 mb-4">
                Refunds are processed to the original payment method within
                5–10 business days after the returned item is received.
              </p>
            </section>

            {/* 7. Intellectual Property */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Intellectual Property
              </h2>
              <p className="text-gray-600 mb-4">
                The service and its content, features, and functionality are the
                property of Handcrafted Haven and its licensors. The platform is
                protected by copyright, trademark, and other laws.
              </p>
              <p className="text-gray-600 mb-4">
                Sellers retain ownership of their product designs and grant us a
                license to display and market them on our platform.
              </p>
            </section>

            {/* 8. Prohibited Uses */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Prohibited Uses
              </h2>
              <p className="text-gray-600 mb-4">You may not use our service:</p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>For any unlawful purpose</li>
                <li>To violate local or international laws</li>
                <li>To infringe upon intellectual property rights</li>
                <li>To harass, defame, or discriminate</li>
                <li>To submit false or misleading information</li>
                <li>To upload malicious or harmful code</li>
              </ul>
            </section>

            {/* 9. Disclaimer */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Disclaimer</h2>
              <p className="text-gray-600 mb-4">
                The information on this website is provided “as is”. To the
                fullest extent permitted by law, Handcrafted Haven disclaims all
                warranties, express or implied.
              </p>
            </section>

            {/* 10–14 Other Legal Sections */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Limitations</h2>
              <p className="text-gray-600 mb-4">
                Handcrafted Haven is not liable for damages resulting from the
                use or inability to use the website or its materials.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Accuracy of Materials</h2>
              <p className="text-gray-600 mb-4">
                The materials may include errors or outdated information. We do
                not guarantee accuracy or completeness of website content.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Links</h2>
              <p className="text-gray-600 mb-4">
                Linked sites are not reviewed or endorsed by us. We are not
                responsible for their content or accuracy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Modifications</h2>
              <p className="text-gray-600 mb-4">
                We may update these terms at any time without notice. By using
                the website, you agree to the current version.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Governing Law</h2>
              <p className="text-gray-600 mb-4">
                These terms are governed by and construed in accordance with the
                laws of Kenya. You agree to the exclusive jurisdiction of the
                Kenyan courts.
              </p>
            </section>

            {/* 15. Contact */}
            <section className="mb-8" aria-label="Contact Information">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Contact Information</h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about these Terms & Conditions, contact us at:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  Email: legal@handcraftedhaven.com<br />
                  Address: 123 Artisan Way, Craft City, Nairobi<br />
                  Phone: +254 700 123 456
                </p>
              </div>
            </section>
          </div>

          {/* CTA Section */}
          <div className="mt-12 text-center" aria-label="Support Contact CTA">
            <div className="bg-indigo-50 p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Have Questions About Our Terms?
              </h3>
              <p className="text-gray-600 mb-6">
                Our support team is here to clarify any questions you may have.
              </p>
              <a
                href="/contact"
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
