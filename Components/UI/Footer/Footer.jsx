import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { headerLinks } from "@/utils/headerLinks";
import { contactInfo } from "./FooterContact";
import Copyright from "./Copyright";
import ContactInfo from "./ContactInfo";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer id="footer" className={styles.footerSection}>
      <Container maxWidth="xl" className="row">
        <div className={styles.footerWrapper}>
          <nav className={styles.linksContainer} aria-label="Footer navigation">
            <Typography
              variant="subtitle1"
              component="div"
              sx={{ marginBottom: "8px" }}
              color="var(--light-on-surface)"
            >
              Useful links
            </Typography>
            <ul className={styles.menuList}>
              {headerLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.url} className={`${styles.link} body2`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.contactWrapper}>
            <ContactInfo contactInfo={contactInfo} />
          </div>
        </div>
      </Container>
      <Copyright />
    </footer>
  );
}
