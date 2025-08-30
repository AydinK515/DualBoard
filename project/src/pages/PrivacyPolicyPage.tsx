// src/pages/PrivacyPolicyPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to="/">
                <img
                  src="/Dualboard-logo.jpg"
                  alt="DualBoard Logo"
                  className="w-10 h-10 rounded-lg object-cover shadow-sm"
                />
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

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <Link to="/" className="text-sm text-gray-600 hover:underline mb-6 inline-block">
          Back to home
        </Link>

        <h1 className="text-3xl font-bold mb-2 text-gray-900">Privacy Policy</h1>
        <p className="text-sm text-gray-600 mb-8">Effective date: August 29, 2025</p>

        <section className="text-gray-800">
          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">1. Introduction</h2>
          <p className="text-gray-700 mb-4">
            Welcome to the Privacy Policy for DualBoard. This Privacy Policy explains how we handle data when you use the DualBoard whiteboard service. By using DualBoard, you agree to the practices described in this policy.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">2. Information We Collect</h2>
          <ul className="list-disc pl-6 mb-4 text-gray-700">
            <li><strong>Personal Information</strong>: DualBoard does not collect personal information. There is no account system, login, or registration.</li>
            <li><strong>Usage Data</strong>: We collect minimal anonymized usage data through PostHog to improve the functionality of the service. This data cannot be used to identify you.</li>
            <li><strong>User Content</strong>: Anything you draw, paste, or export on the whiteboard remains your responsibility. We do not access or store this content.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">3. How We Use Information</h2>
          <p className="text-gray-700 mb-4">
            We use the collected data only to operate and improve the service, analyze usage to fix bugs, and enhance the user experience. We do not use data for advertising and do not sell any information to third parties.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">4. Data Retention and Deletion</h2>
          <p className="text-gray-700 mb-4">
            Since we collect almost no personal information, most data is either not stored or is anonymized. Analytics data may be retained by PostHog according to their policies. You may contact <a href="mailto:support@dualboard.app" className="text-blue-600 hover:underline">support@dualboard.app</a> for any questions.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">5. Data Security</h2>
          <p className="text-gray-700 mb-4">
            We implement reasonable measures to protect data, but no system is completely secure. We cannot guarantee the absolute security of any data transmitted or stored online.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">6. Website Analytics</h2>
          <p className="text-gray-700 mb-4">
            We use PostHog for anonymous analytics. This includes usage patterns such as interactions with the whiteboard. This data is not used for advertising purposes. You can block analytics scripts using browser extensions or privacy settings.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">7. Third-Party Services</h2>
          <p className="text-gray-700 mb-4">
            DualBoard may rely on third-party services for hosting or analytics. We are not responsible for their privacy practices. Consult their respective policies for details.
          </p>


          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">9. Changes to This Privacy Policy</h2>
          <p className="text-gray-700 mb-4">
            We may update this Privacy Policy at any time. Material changes will be posted on the service with a revised effective date. Continued use of DualBoard indicates acceptance of the updated policy.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">10. Your Rights</h2>
          <p className="text-gray-700 mb-4">
            Because we collect almost no personal data, typical data access or deletion requests are limited. If you have questions or wish to exercise your rights, contact <a href="mailto:support@dualboard.app" className="text-blue-600 hover:underline">support@dualboard.app</a>.
          </p>

        </section>
      </main>

      {/* Footer */}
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

export default PrivacyPolicyPage;
