import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/AnarcLogo.png" alt="ANARC" />
          </div>

          <h2>
            ANARC
          </h2>

          <div className="footer-institute">NIT Agartala</div>

          <p className="footer-description">
            Exploring electronics, robotics and technology through hands-on
            projects, innovation, competitions and collaborative learning.
          </p>

          {/* Instagram */}
          <div className="footer-socials">
            {/* Instagram */}
            <a href="#" aria-label="Instagram" className="social-icon">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>

            {/* GitHub */}
            <a href="#" aria-label="GitHub" className="social-icon">
              <svg viewBox="0 0 24 24">
                <path
                  d="M12 2C6.48 2 2 6.58 2 12.22
                  c0 4.51 2.87 8.34 6.84 9.69
                  .5.1.68-.22.68-.48
                  0-.24-.01-.88-.01-1.73
                  -2.78.62-3.37-1.38-3.37-1.38
                  -.45-1.18-1.11-1.5-1.11-1.5
                  -.91-.64.07-.63.07-.63
                  1 .07 1.53 1.05 1.53 1.05
                  .9 1.57 2.35 1.12 2.92.86
                  .09-.67.35-1.12.64-1.38
                  -2.22-.26-4.56-1.14-4.56-5.05
                  0-1.12.39-2.03 1.03-2.75
                  -.1-.26-.45-1.3.1-2.7
                  0 0 .84-.28 2.75 1.05
                  .8-.23 1.65-.35 2.5-.35
                  .85 0 1.7.12 2.5.35
                  1.91-1.33 2.75-1.05 2.75-1.05
                  .55 1.4.2 2.44.1 2.7
                  .64.72 1.03 1.63 1.03 2.75
                  0 3.92-2.34 4.78-4.57 5.04
                  .36.32.68.95.68 1.92
                  0 1.38-.01 2.49-.01 2.83
                  0 .27.18.59.69.48
                  A10.22 10.22 0 0 0 22 12.22
                  C22 6.58 17.52 2 12 2Z"
                />
              </svg>
            </a>

            {/* LinkedIn */}
            <a href="#" aria-label="LinkedIn" className="social-icon">
              <svg viewBox="0 0 24 24">
                <path
                  d="M6.5 8.5H3V21h3.5V8.5ZM4.75 3
                  C3.65 3 3 3.72 3 4.65
                  S3.65 6.3 4.73 6.3h.02
                  C5.85 6.3 6.5 5.58 6.5 4.65
                  6.48 3.72 5.85 3 4.75 3ZM21 13.84
                  c0-3.77-2.01-5.53-4.69-5.53
                  -2.16 0-3.13 1.19-3.67 2.03V8.5H9.15
                  V21h3.49v-6.16c0-1.63.31-3.21 2.33-3.21
                  1.99 0 2.02 1.87 2.02 3.32V21H21v-7.16Z"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Link */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#">Events</a>
          <a href="#">Team</a>
          <a href="#">Projects</a>
          <a href="#">Contact</a>
        </div>

        {/* Resources */}

        <div className="footer-column">
          <h3>Resources</h3>

          <a href="#">Learning Resources</a>
          <a href="#">Workshop Materials</a>
          <a href="#">Projects</a>
          <a href="#">Documentation</a>
        </div>

        {/* Nit Agartala */}

        <div className="footer-column important-links">
          <h3>NIT Agartala</h3>

          <a href="#">Institute Website</a>

          <a href="#">NIT Agartala</a>

          <p>
            Jirania, West Tripura
            <br />
            Tripura – 799046
          </p>
        </div>
      </div>

      {/* Bottom of Footer */}
      <div className="footer-bottom">
        <p>
          © 2026 Anarc, NIT Agartala. All rights reserved.
        </p>

        <p>
          Made with
          <span className="footer-heart">♡</span>
          by Ashish Kiran
        </p>
      </div>
    </footer>
  );
}

export default Footer;
