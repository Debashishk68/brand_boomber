
export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand" href="#top">
              <img
                src="/logo.png"
                alt="BrandBoomer logo"
                width="42"
                height="42"
              />
              <span>
                Brand<span className="footer-accent">Boomer</span>
              </span>
            </a>

            <p>
              Building modern digital experiences through web development,
              creative solutions, and innovative technology.
            </p>
          </div>

          <a href="#top" className="back-to-top">
            Back to top <span>↑</span>
          </a>
        </div>

        <div className="fb">
          <span>
            © {new Date().getFullYear()} BrandBoomer. All rights reserved.
          </span>

          <span>Designed & Developed with passion.</span>
        </div>
      </div>
    </footer>
  );
}
