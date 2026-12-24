import MobileHeader from '@/components/MobileHeader';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-muted dark:bg-gray-950">
      <MobileHeader title="Privacy Policy" />

      <div className="max-w-2xl mx-auto px-5 py-8 space-y-8">
        <div>
          <p className="text-sm text-muted-foreground dark:text-muted-foreground/60">Last updated: April 7, 2026</p>
          <p className="mt-3 text-muted-foreground dark:text-muted-foreground/40 leading-relaxed">
            CareGuide is a free, student-built app designed to help you find nearby medical facilities. 
            We take your privacy seriously and want to be fully transparent about the information we collect and why.
          </p>
        </div>

        <Section title="1. Information We Collect">
          <SubSection title="Location Data">
            <p>When you use the "Find Nearby" or "Find Care" features, we request your device's GPS coordinates to calculate distances to hospitals near you. <strong>Location data is processed on-device and is never stored on our servers.</strong></p>
          </SubSection>

          <SubSection title="Reviews You Submit">
            <p>If you submit a hospital review, we collect:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground dark:text-muted-foreground/40">
              <li>Star rating (1–5)</li>
              <li>Written review text</li>
              <li>Whether you would recommend the facility</li>
              <li>Your visit date (optional)</li>
              <li>Your account email (linked to the review for moderation)</li>
            </ul>
          </SubSection>

          <SubSection title="Feedback Form Data">
            <p>If you submit feedback through the Feedback page, we collect:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground dark:text-muted-foreground/40">
              <li>Your helpfulness rating (Yes / Somewhat / No)</li>
              <li>Improvement suggestions you write</li>
              <li>Your email address (optional, only if you provide it)</li>
            </ul>
          </SubSection>

          <SubSection title="Account Information">
            <p>If you create an account, we collect your <strong>name</strong> and <strong>email address</strong> via the authentication system. We do not store passwords directly — authentication is handled securely by our platform provider.</p>
          </SubSection>

          <SubSection title="Usage Analytics">
            <p>We collect anonymized analytics events (e.g., which pages you visit, which buttons you tap) to understand how the app is used and improve it. These events do <strong>not</strong> include personally identifiable information.</p>
          </SubSection>
        </Section>

        <Section title="2. Information We Do NOT Collect">
          <ul className="list-disc list-inside space-y-1 text-muted-foreground dark:text-muted-foreground/40">
            <li>We do <strong>not</strong> store your GPS location permanently</li>
            <li>We do <strong>not</strong> sell your data to third parties</li>
            <li>We do <strong>not</strong> collect payment information</li>
            <li>We do <strong>not</strong> track you across other websites or apps</li>
            <li>We do <strong>not</strong> collect health or medical records</li>
          </ul>
        </Section>

        <Section title="3. How We Use Your Data">
          <ul className="list-disc list-inside space-y-1 text-muted-foreground dark:text-muted-foreground/40">
            <li>To display hospital results near you</li>
            <li>To show community reviews on hospital pages</li>
            <li>To improve the app based on feedback</li>
            <li>To moderate reviews and prevent abuse</li>
            <li>To understand aggregate usage patterns (analytics)</li>
          </ul>
        </Section>

        <Section title="4. Data Storage & Security">
          <p className="text-muted-foreground dark:text-muted-foreground/40 leading-relaxed">
            Your data is stored securely using Base44's cloud infrastructure with industry-standard encryption at rest and in transit. Only authorized team members have access to the database.
          </p>
        </Section>

        <Section title="5. Data Retention">
          <p className="text-muted-foreground dark:text-muted-foreground/40 leading-relaxed">
            Reviews and feedback are retained indefinitely to maintain the quality of the app's community data. If you wish to delete your account and associated data, you can do so from the <strong>Settings</strong> page. Anonymized analytics data may be retained for statistical purposes.
          </p>
        </Section>

        <Section title="6. Third-Party Services">
          <p className="text-muted-foreground dark:text-muted-foreground/40 leading-relaxed">
            This app uses the following third-party services which may process data on our behalf:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground dark:text-muted-foreground/40">
            <li><strong>Base44</strong> — hosting, database, authentication, and analytics</li>
            <li><strong>OpenStreetMap / Leaflet</strong> — map tile rendering (no personal data shared)</li>
            <li><strong>Google Maps</strong> — directions links (opened in a new tab, governed by Google's privacy policy)</li>
          </ul>
        </Section>

        <Section title="7. Children's Privacy">
          <p className="text-muted-foreground dark:text-muted-foreground/40 leading-relaxed">
            This app is not directed at children under the age of 13. We do not knowingly collect personal information from children.
          </p>
        </Section>

        <Section title="8. Changes to This Policy">
          <p className="text-muted-foreground dark:text-muted-foreground/40 leading-relaxed">
            We may update this Privacy Policy from time to time. Significant changes will be noted with an updated "Last updated" date at the top of this page.
          </p>
        </Section>

        <Section title="9. Contact">
          <p className="text-muted-foreground dark:text-muted-foreground/40 leading-relaxed">
            If you have any questions about this Privacy Policy, please reach out via the <strong>Feedback</strong> page within the app.
          </p>
        </Section>

        <div className="pb-8" />
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-border dark:border-gray-700 space-y-4">
      <h2 className="text-lg font-semibold text-foreground dark:text-white">{title}</h2>
      {children}
    </div>
  );
}

function SubSection({ title, children }) {
  return (
    <div className="space-y-1">
      <h3 className="font-medium text-foreground dark:text-gray-200">{title}</h3>
      <div className="text-muted-foreground dark:text-muted-foreground/40 leading-relaxed text-sm">{children}</div>
    </div>
  );
}