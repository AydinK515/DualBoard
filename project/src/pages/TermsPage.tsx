// src/pages/TermsPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to="/">
                <img src="/Dualboard-logo.jpg" alt="DualBoard Logo" className="w-10 h-10 rounded-lg object-cover shadow-sm" />
              </Link>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">DualBoard</h2>
                <p className="text-sm text-gray-600">Face-to-Face Collaboration</p>
              </div>
            </div>

            <div>
              <a
                href="https://blog.dualboard.app"
                target="_self"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Blog
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <Link to="/" className="text-sm text-gray-600 hover:underline mb-6 inline-block">Back to home</Link>

        <h1 className="text-3xl font-bold mb-2 text-gray-900">Terms of Service</h1>
        <p className="text-sm text-gray-600 mb-8">Effective date: August 29, 2025</p>

        <section className="text-gray-800">
          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">1. Acceptance of Terms</h2>
          <p className="text-gray-700 mb-4">
            By accessing or using DualBoard (the "Service") via <a href="https://dualboard.app" className="text-blue-600 hover:underline">https://dualboard.app</a>, you agree to comply with and be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you must immediately stop using the Service.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">2. Use of the Service</h2>
          <p className="text-gray-700 mb-4">
            DualBoard grants users a limited, non-exclusive, non-transferable license to access and use the Service for personal or educational purposes only. Users are responsible for all activity that occurs under their access.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">3. Prohibited Conduct</h2>
          <p className="text-gray-700 mb-3">Users must not:</p>
          <ul className="list-disc pl-6 mb-4 text-gray-700">
            <li>Engage in any unlawful activity or violate applicable laws</li>
            <li>Attempt to interfere with or disrupt the Service or its infrastructure</li>
            <li>Access data or areas without permission</li>
            <li>Attempt to bypass security measures</li>
            <li>Upload malicious code, spam, or harmful content</li>
            <li>Infringe on the rights of others, including intellectual property or privacy rights</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">4. User Content</h2>
          <p className="text-gray-700 mb-3">
            Any drawings, text, or other content created, uploaded, or exported through the Service (“User Content”) remains the responsibility of the user.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">5. Data and Analytics</h2>
          <p className="text-gray-700 mb-3">
            DualBoard collects minimal data to improve the functionality of the Service. Usage analytics are anonymous.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">6. Third-Party Services</h2>
          <p className="text-gray-700 mb-4">
            The Service may rely on third-party services for hosting, analytics, or other functions. DualBoard is not responsible for the practices of these third-party providers.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">7. Intellectual Property</h2>
          <p className="text-gray-700 mb-4">
            All content, graphics, code, and materials associated with DualBoard are owned or licensed by DualBoard. Users may save or use their own content for personal or educational purposes only. Redistribution, reproduction, or commercial use of the Service or its materials without written permission is prohibited.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">8. Limitation of Liability</h2>
          <p className="text-gray-700 mb-4">
            DualBoard is provided “as-is” and “as-available.” To the fullest extent permitted by law, DualBoard disclaims all liability for any direct, indirect, incidental, or consequential damages arising from use or inability to use the Service, including loss of data or profits.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">9. Warranties</h2>
          <p className="text-gray-700 mb-4">
            The Service is provided without warranties of any kind, whether express, implied, statutory, or otherwise, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. No uninterrupted or error-free operation is guaranteed.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">10. Indemnification</h2>
          <p className="text-gray-700 mb-4">
            Users agree to indemnify, defend, and hold harmless DualBoard, its officers, employees, and affiliates from any claims, damages, or expenses arising from your use of the Service, violation of these Terms, or infringement of third-party rights.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">11. Termination</h2>
          <p className="text-gray-700 mb-4">
            DualBoard may suspend or terminate your access to the Service at any time, without notice, for any reason, including violation of these Terms. Termination does not limit other legal remedies available.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">12. Governing Law</h2>
          <p className="text-gray-700 mb-4">
            These Terms are governed by applicable international law. Disputes arising under these Terms will be resolved in accordance with governing law and through binding arbitration if necessary.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">13. Changes to Terms</h2>
          <p className="text-gray-700 mb-4">
            DualBoard may update these Terms at any time. Material changes will be posted on the Service with a revised effective date. Users are encouraged to review the Terms periodically.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">14. Contact</h2>
          <p className="text-gray-700 mb-4">
            Questions regarding these Terms can be directed to <a href="mailto:support@dualboard.app" className="text-blue-600 hover:underline">support@dualboard.app</a>.
          </p>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center gap-3">
              <img src="/Dualboard-logo.jpg" alt="DualBoard Logo" className="w-8 h-8 rounded-lg object-cover" />
              <div>
                <h3 className="text-xl font-bold">DualBoard</h3>
                <p className="text-gray-400 text-sm">Face-to-Face Collaboration</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left text-gray-400 text-sm">
              <p>&copy; 2025 DualBoard. Built for better collaboration.</p>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/terms" className="text-gray-300 hover:text-white text-sm">Terms of Service</Link>
              <Link to="/privacy" className="text-gray-300 hover:text-white text-sm">Privacy Policy</Link>
              <a href="https://blog.dualboard.app" target="_self" rel="noopener noreferrer" className="text-gray-300 hover:text-white text-sm">Blog</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TermsPage;
