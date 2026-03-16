import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import '../globals.css';
import '../legal.css';

const PrivacyPolicy = () => {
    return (
        <div>
            <Navbar />
            <div className="privacy container">
                <h1>Privacy Policy</h1>
                <p>Effective Date: September 2025</p>

                <p>
                    This Privacy Policy ("Policy") explains how <strong>CanvasHack</strong>
                    ("we," "us," or "our") collects, uses, discloses, and protects your
                    personal data when you use the CanvasHack website
                    (<a href="https://canvashack.com">CanvasHack.com</a>) and the CanvasHack
                    Chrome Extension (collectively referred to as the "Services"). By using
                    our Services, you agree to the practices outlined in this Policy. If you
                    do not agree, please refrain from using the Services.
                </p>

                <section>
                    <h2>1. Information We Collect</h2>
                    <p>We may collect the following categories of information:</p>
                    <ul>
                        <li><strong>Account Information:</strong> Email address and related subscription details.</li>
                        <li><strong>Payment Data:</strong> Payment details are securely processed through <strong>Stripe</strong>. We do not collect or store card numbers or banking details.</li>
                        <li><strong>Usage Data:</strong> Anonymous data about how you interact with our extension and website to improve features and performance.</li>
                        <li><strong>Technical Data:</strong> Browser type, operating system, device information, IP address, and extension version.</li>
                    </ul>
                </section>

                <section>
                    <h2>2. How We Use Information</h2>
                    <p>We use the information we collect to:</p>
                    <ul>
                        <li>Provide, maintain, and improve our Services.</li>
                        <li>Process payments and manage subscriptions.</li>
                        <li>Communicate with you regarding updates, support, and features.</li>
                        <li>Ensure the security and integrity of the Services.</li>
                        <li>Comply with all legal and regulatory obligations.</li>
                    </ul>
                </section>

                <section>
                    <h2>3. Sharing Information</h2>
                    <p>
                        We do not sell or rent your personal information. We may share your
                        information with:
                    </p>
                    <ul>
                        <li><strong>Service Providers:</strong> Such as Stripe (payments) and Resend (email).</li>
                        <li><strong>Legal Authorities:</strong> If required by law or in response to valid requests.</li>
                        <li><strong>Business Transfers:</strong> In case of a merger, acquisition, or asset sale.</li>
                    </ul>
                </section>

                <section>
                    <h2>4. Data Retention</h2>
                    <p>
                        We retain your data only as long as necessary to provide our Services
                        or comply with legal obligations. Once no longer required, your data
                        will be securely deleted.
                    </p>
                </section>

                <section>
                    <h2>5. Your Rights</h2>
                    <p>Depending on your location, you may have the right to:</p>
                    <ul>
                        <li>Access and request a copy of your personal data.</li>
                        <li>Request correction or deletion of your information.</li>
                        <li>Withdraw consent to processing where applicable.</li>
                        <li>Request data portability in a structured format.</li>
                    </ul>
                    <p>
                        To exercise these rights, contact us at{" "}
                        <a href="mailto:support@canvashack.com">support@canvashack.com</a>.
                    </p>
                </section>

                <section>
                    <h2>6. Children's Privacy</h2>
                    <p>
                        CanvasHack is not directed to children under 13. We do not knowingly
                        collect personal data from minors.
                    </p>
                </section>

                <section>
                    <h2>7. Updates to This Policy</h2>
                    <p>
                        We may update this Policy to reflect changes in our practices or for
                        legal and operational reasons. Updates will be posted here with a new
                        effective date. Your continued use of the Services after updates
                        indicates acceptance of the revised Policy.
                    </p>
                </section>

                <section>
                    <h2>8. Contact Us</h2>
                    <p>
                        If you have questions or concerns about this Policy, please contact us
                        at: <br />
                        <strong>Email:</strong>{" "}
                        <a href="mailto:support@canvashack.com">support@canvashack.com</a>
                    </p>
                </section>
            </div>
            <Footer />
        </div>
    );
};

export default PrivacyPolicy;