import { PageHeader, PageHeaderDescription, PageHeaderHeading } from '@/components/page-header';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12">
      <PageHeader>
        <PageHeaderHeading>Privacy Policy</PageHeaderHeading>
        <PageHeaderDescription>Last updated: {new Date().toLocaleDateString()}</PageHeaderDescription>
      </PageHeader>
      <div className="prose max-w-none mt-8">
        <p>
          Welcome to Nebula Host. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our application.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          We may collect information about you in a variety of ways. The information we may collect includes:
        </p>
        <ul>
          <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, that you voluntarily give to us when you register with the application.</li>
          <li><strong>Uploaded Data:</strong> We collect the applications and related content you upload to our service for the purpose of hosting and security scanning.</li>
          <li><strong>Usage Data:</strong> Information our servers automatically collect when you access the app, such as your IP address, browser type, and the pages you have viewed.</li>
        </ul>
        <h2>2. Use of Your Information</h2>
        <p>
          Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you to:
        </p>
        <ul>
          <li>Create and manage your account.</li>
          <li>Deploy and host your applications.</li>
          <li>Scan uploaded applications for security threats.</li>
          <li>Email you regarding your account or order.</li>
          <li>Monitor and analyze usage and trends to improve your experience.</li>
        </ul>
        <h2>3. Disclosure of Your Information</h2>
        <p>
          We do not share your information with third parties except as described in this Privacy Policy. We may share information about you in certain situations, including:
        </p>
        <ul>
            <li>By Law or to Protect Rights</li>
            <li>Third-Party Service Providers</li>
            <li>Business Transfers</li>
        </ul>
        <h2>4. Security of Your Information</h2>
        <p>
          We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
        </p>
        <h2>5. Contact Us</h2>
        <p>
          If you have questions or comments about this Privacy Policy, please contact us at: support@nebulahost.example.com
        </p>
      </div>
    </div>
  );
}
