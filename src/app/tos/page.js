import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import '../globals.css';
import '../legal.css';

const TOS = () => {
    return (
        <div>
            <Navbar />
            <div className="privacy container">
                <h1>Terms of Service</h1>
                <p>Effective Date: September 2025</p>

                <p>
                    Welcome to <strong>CanvasHack</strong> ("we," "us," "our"). These Terms
                    of Service ("Terms") govern your use of our website
                    (<a href="https://canvashack.com">CanvasHack.com</a>) and the CanvasHack
                    Chrome Extension (collectively, the "Services"). By accessing or using
                    the Services, you agree to be bound by these Terms. If you do not agree,
                    please stop using the Services immediately.
                </p>

                <section>
                    <h2>1. Eligibility</h2>
                    <p>
                        You must be at least 13 years old to use our Services. If you are a
                        minor in your jurisdiction, you must have parental or guardian
                        consent.
                    </p>
                </section>

                <section>
                    <h2>2. Use of Services</h2>
                    <ul>
                        <li>You agree to use our Services only for lawful purposes.</li>
                        <li>You may not copy, reverse engineer, or misuse the Services.</li>
                        <li>
                            We reserve the right to suspend or terminate accounts that violate
                            these Terms.
                        </li>
                    </ul>
                </section>

                <section>
                    <h2>3. Payments</h2>
                    <p>
                        Payments are processed securely via <strong>Stripe</strong>. We do not
                        collect or store your credit card information. The only personal data
                        we collect is your <strong>email address</strong> for account and
                        subscription management.
                    </p>
                    <p>
                        By purchasing a subscription (monthly or lifetime), you authorize
                        Stripe to charge your payment method according to the plan you select.
                    </p>
                </section>

                <section>
                    <h2>4. Refunds</h2>
                    <section>
                        <p>
                            All purchases are considered <strong>final</strong>, unless otherwise
                            required by law. However, in certain circumstances, refunds may be granted
                            at the sole discretion of the owner. If you believe your situation requires
                            special consideration, please contact us at{" "}
                            <a href="mailto:support@canvashack.com">support@canvashack.com</a>.
                            Refund decisions are handled on a case-by-case basis and may be issued if
                            the owner determines that the issue warrants a refund or as an act of
                            goodwill.
                        </p>
                    </section>

                </section>

                <section>
                    <h2>5. Intellectual Property</h2>
                    <p>
                        All content, trademarks, and code associated with CanvasHack are the
                        property of CanvasHack. You may not copy, distribute, or exploit them
                        without our written permission.
                    </p>
                </section>

                <section>
                    <h2>6. Limitation of Liability</h2>
                    <p>
                        The Services are provided "as is" and "as available." We disclaim all
                        warranties, express or implied. To the fullest extent permitted by
                        law, we shall not be liable for any damages arising from your use of
                        the Services.
                    </p>
                </section>

                <section>
                    <h2>7. Modifications to Terms</h2>
                    <p>
                        We may revise these Terms from time to time. Changes will be posted on
                        this page with an updated effective date. Your continued use of the
                        Services means you accept the updated Terms.
                    </p>
                </section>

                <section>
                    <h2>8. Contact Us</h2>
                    <p>
                        For questions about these Terms, contact us at: <br />
                        <strong>Email:</strong>{" "}
                        <a href="mailto:support@canvashack.com">support@canvashack.com</a>
                    </p>
                </section>
            </div>
            <Footer />
        </div>
    );
};

export default TOS;