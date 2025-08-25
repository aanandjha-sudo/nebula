import { PageHeader, PageHeaderDescription, PageHeaderHeading } from '@/components/page-header';

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto max-w-4xl py-12">
      <PageHeader>
        <PageHeaderHeading>Terms of Service</PageHeaderHeading>
        <PageHeaderDescription>Last updated: {new Date().toLocaleDateString()}</PageHeaderDescription>
      </PageHeader>
      <div className="prose max-w-none mt-8">
        <p>
          Please read these Terms of Service carefully before using the Nebula Host application operated by us.
        </p>
        <h2>1. Conditions of Use</h2>
        <p>
          By using this application, you certify that you have read and reviewed this Agreement and that you agree to comply with its terms. If you do not want to be bound by the terms of this Agreement, you are advised to leave the application accordingly.
        </p>
        <h2>2. Privacy Policy</h2>
        <p>
          Before you continue using our application, we advise you to read our privacy policy regarding our user data collection. It will help you better understand our practices.
        </p>
        <h2>3. User Account</h2>
        <p>
          As a user of this application, you may be asked to register with us and provide private information. You are responsible for ensuring the accuracy of this information, and you are responsible for maintaining the safety and security of your identifying information.
        </p>
        <h2>4. Prohibited Activities</h2>
        <p>
            You agree not to use the Service for any unlawful purpose or any purpose prohibited under this clause. You agree not to use the Service in any way that could damage the Service, the services, or the general business of Nebula Host. This includes, but is not limited to:
        </p>
        <ul>
            <li>Uploading or hosting malicious software, illegal content, or phishing websites.</li>
            <li>Attempting to gain unauthorized access to the service or other users' accounts.</li>
            <li>Violating intellectual property rights of others.</li>
        </ul>
        <h2>5. Limitation on Liability</h2>
        <p>
            Nebula Host is not liable for any damages that may occur to you as a result of your misuse of our application.
        </p>
        <h2>6. Governing Law</h2>
        <p>
          This Agreement is governed by the laws of the jurisdiction in which Nebula Host is located.
        </p>
        <h2>7. Changes to This Agreement</h2>
        <p>
          We reserve the right to edit, modify, and change this Agreement at any time. We shall let our users know of these changes through electronic mail. This Agreement is an understanding between Nebula Host and the user, and this supersedes and replaces all prior agreements regarding the use of this application.
        </p>
      </div>
    </div>
  );
}
