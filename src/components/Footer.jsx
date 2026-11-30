import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-columns">
          <div className="footer-col">
            <h3>Support</h3>
            <ul>
              <li><a href="#">Global Service System</a></li>
              <li><a href="#">Service Products</a></li>
              <li><a href="#">Warranty Policy</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>News&Case</h3>
            <ul>
              <li><a href="#">News</a></li>
              <li><a href="#">Video</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>About Maipu</h3>
            <ul>
              <li><a href="#">Company Profile</a></li>
              <li><a href="#">Milestone</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contact Us</h3>
            <p>Tel: +52 55 1234 5678</p>
            <p>E-mail: contacto@maipu.mx</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>COPYRIGHT: 2026 Maipu International.</p>
          <div className="footer-legal">
            <a href="#">Aviso Legal</a> | <a href="#">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
export default Footer