
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Privacy Policy</CardTitle>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </CardHeader>
        <CardContent className="space-y-6 text-foreground/80 prose prose-lg max-w-none">
          <section>
            <h2 className="text-xl font-headline font-semibold">1. Introduction</h2>
            <p>
              Welcome to Kenya Classifieds (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us. This Privacy Policy applies to all information collected through our website and/or any related services, sales, marketing or events. Please also review our <Link href="/terms-of-service" className="underline hover:text-primary">Terms of Service</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-headline font-semibold">2. Information We Collect</h2>
            <p>
              We collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, when you participate in activities on the website or otherwise when you contact us. The personal information we collect may include your name, email address, phone number, and other similar information.
            </p>
              <p>When you use our identity verification services, we may collect images of your face as described in the verification process. This information is used solely for the purpose of verifying your identity and is processed by our AI partners.</p>
          </section>

          <section>
            <h2 className="text-xl font-headline font-semibold">3. How We Use Your Information</h2>
            <p>
              We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To facilitate account creation and logon process.</li>
              <li>To post testimonials with your consent.</li>
              <li>To manage user accounts and keep them secure.</li>
              <li>To send administrative information to you.</li>
              <li>To protect our Services from fraud and abuse.</li>
              <li>To enforce our terms, conditions and policies.</li>
            </ul>
          </section>

           <section>
            <h2 className="text-xl font-headline font-semibold">4. Will Your Information Be Shared With Anyone?</h2>
            <p>
              We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We do not sell, rent, or trade any of your information with third parties for their promotional purposes.
            </p>
          </section>
          
          <section>
            <h2 className="text-xl font-headline font-semibold">5. How Do We Keep Your Information Safe?</h2>
            <p>
                We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third parties will not be able to defeat our security, and improperly collect, access, steal, or modify your information.
            </p>
           </section>

          <section>
            <h2 className="text-xl font-headline font-semibold">6. Contact Us</h2>
            <p>
              If you have questions or comments about this policy, you may email us at privacy@kenyaclassifieds.com.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
