
export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="fg">
          {/* Brand */}
          <div className="footer-brand">
            <a className="brand" href="#top">
              <img src="/logo.png" alt="Brand Boomer logo" width="38" height="38" />
              <span>Brand Boomer</span>
            </a>

            <p>
              Building modern digital experiences through web development,
              creative solutions, and innovative technology.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="#about">About Me</a></li>
              <li><a href="#services">My Services</a></li>
              <li><a href="#work">Projects</a></li>
              <li><a href="#skills">Skills & Technologies</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4>What I Do</h4>
            <ul>
              <li><a href="#services">Web Development</a></li>
              <li><a href="#services">Full Stack Development</a></li>
              <li><a href="#services">Frontend Development</a></li>
              <li><a href="#services">AI / ML Solutions</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4>Connect</h4>
            <ul>
              <li>
                <a href="https://www.instagram.com/brandboomer.in" target="_blank" rel="noopener noreferrer">
                  Instagram ↗
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/brandboomer/" target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href="https://x.com/brand_boomer" target="_blank" rel="noopener noreferrer">
                  X ↗
                </a>
              </li>
              <li>
                <a href="https://youtube.com/@brandboomerin" target="_blank" rel="noopener noreferrer">
                  YouTube ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Large Text */}
        <div className="big" aria-hidden="true">
          LET'S BUILD.
        </div>

        {/* Bottom Bar */}
        <div className="fb">
          <span>© {new Date().getFullYear()} Brand Boomer. All rights reserved.</span>
          <span>Designed & Developed with passion.</span>
        </div>
      </div>
    </footer>
  );
}
