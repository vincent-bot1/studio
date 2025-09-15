
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Terms of Service</CardTitle>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </CardHeader>
        <CardContent className="space-y-6 text-foreground/80 prose prose-lg max-w-none">
          <section>
            <h2 className="text-xl font-headline font-semibold">1. Acceptance of Terms</h2>
            <p>
              By accessing and using Kenya Classifieds (&quot;the Service&quot;), you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services. Any participation in this service will constitute acceptance of this agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-headline font-semibold">2. User Conduct</h2>
            <p>
              You agree to not use the Service to post or transmit any material which is threatening, defamatory, obscene, indecent, seditious, offensive, pornographic, abusive, liable to incite racial hatred, discriminatory, menacing, scandalous, inflammatory, blasphemous, in breach of confidence, in breach of privacy or which may cause annoyance or inconvenience.
            </p>
             <p>
                We reserve the right to block or terminate any account that violates our terms of service, without notice.
              </p>
          </section>
          
           <section>
            <h2 className="text-xl font-headline font-semibold">3. Payments and Delivery</h2>
            <p>
                Some services on our platform, such as posting a premium ad or arranging for delivery, may require payment. All payments are processed through secure third-party payment gateways like M-Pesa. Delivery fees are calculated based on the product size, weight, and delivery distance. All charges will be clearly displayed to you before you confirm a transaction. By completing a transaction, you agree to pay the specified amount.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-headline font-semibold">4. User Reviews and Ratings</h2>
            <p>
              Users may post reviews, comments, and other content, as long as the content is not illegal, obscene, threatening, defamatory, invasive of privacy, infringing of intellectual property rights, or otherwise injurious to third parties or objectionable. You are responsible for the content you post. We reserve the right (but not the obligation) to remove or edit such content. By posting a review, you grant us a non-exclusive, royalty-free, perpetual, and irrevocable right to use, reproduce, modify, adapt, publish, and display such content.
            </p>
          </section>
          
          <section>
            <h2 className="text-xl font-headline font-semibold">5. Disclaimer of Warranties</h2>
            <p>
                The Service is provided &quot;as is&quot;. We and our suppliers and licensors hereby disclaim all warranties of any kind, express or implied, including, without limitation, the warranties of merchantability, fitness for a particular purpose and non-infringement.
            </p>
           </section>

          <section>
            <h2 className="text-xl font-headline font-semibold">6. Changes to Terms</h2>
            <p>
                We reserve the right to modify these terms from time to time at our sole discretion. Therefore, you should review these page periodically. Your continued use of the Website or our service after any such change constitutes your acceptance of the new Terms.
            </p>
          </section>

           <section>
            <h2 className="text-xl font-headline font-semibold">7. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please review our <Link href="/privacy-policy" className="underline hover:text-primary">Privacy Policy</Link> or contact us at legal@kenyaclassifieds.com.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
