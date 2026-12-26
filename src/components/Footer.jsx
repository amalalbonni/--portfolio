import { externalProps, navItems, site } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <a href="#top" aria-label="Amal Albonni - Back to top">
            <img
              src="/images/logo/amal-logo-horizontal-dark.png"
              alt="Amal Albonni - Front-End Developer"
              className="footer-logo"
            />
          </a>
        </div>

        <nav aria-label="Footer">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-end">
          
        </div>
         </div>
           <div className="footer-bottom">
  <p>© {new Date().getFullYear()} Amal Albonni</p>

  <a href="#top" className="back-to-top">
    Back to top
    <span aria-hidden="true">↑</span>
  </a>
</div>
     
    </footer>
  );
}