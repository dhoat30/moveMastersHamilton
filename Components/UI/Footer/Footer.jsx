import Image from "next/image";
import Link from "next/link";
import Container from "@mui/material/Container";
import Fab from "@mui/material/Fab";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import LocalPhoneRoundedIcon from "@mui/icons-material/LocalPhoneRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import { headerLinks } from "@/utils/headerLinks";
import {
  googleBusinessProfileUrl,
  siteAddress,
  siteEmail,
  siteName,
  sitePhone,
} from "@/utils/siteInfo.mjs";
import styles from "./Footer.module.scss";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className={styles.footer}>
      <Container maxWidth="lg">
        <div className={styles.cta}>
          <div>
            <p className={styles.ctaTitle}>Ready to book your move?</p>
            <p className={styles.ctaText}>
              Tell us what you&apos;re moving and we&apos;ll get back to you with a free quote.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Link href="/get-free-quote" className={styles.ctaButton}>
              Get a free quote
              <ArrowForwardRoundedIcon aria-hidden="true" />
            </Link>
            {sitePhone && (
              <a href={sitePhone.url} className={styles.ctaPhone}>
                <LocalPhoneRoundedIcon aria-hidden="true" />
                {sitePhone.label}
              </a>
            )}
          </div>
        </div>

        <div className={styles.columns}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label={`${siteName} home`}>
              <Image src="/logo.png" alt={siteName} width={120} height={49} />
            </Link>
            <p className={styles.brandText}>
              Hamilton house movers helping households and businesses move
              safely, from a single item to a full home.
            </p>
          </div>

          <nav className={styles.column} aria-labelledby="footer-links-title">
            <h2 id="footer-links-title" className={styles.columnTitle}>Quick links</h2>
            <ul className={styles.list}>
              {headerLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.url} className={styles.textLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/get-free-quote" className={styles.textLink}>
                  Get a free quote
                </Link>
              </li>
            </ul>
          </nav>

          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Contact us</h2>
            <ul className={styles.list}>
              {sitePhone && (
                <li>
                  <a href={sitePhone.url} className={styles.contactItem}>
                    <span className={styles.contactIcon}><LocalPhoneRoundedIcon aria-hidden="true" /></span>
                    <span>{sitePhone.label}</span>
                  </a>
                </li>
              )}
              <li>
                <a href={`mailto:${siteEmail}`} className={styles.contactItem}>
                  <span className={styles.contactIcon}><EmailRoundedIcon aria-hidden="true" /></span>
                  <span className={styles.breakAnywhere}>{siteEmail}</span>
                </a>
              </li>
              {siteAddress && (
                <li>
                  <a
                    href={googleBusinessProfileUrl}
                    className={styles.contactItem}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className={styles.contactIcon}><PlaceRoundedIcon aria-hidden="true" /></span>
                    <address className={styles.address}>
                      {siteAddress}
                      <span className={styles.srOnly}> (opens Google Maps in a new tab)</span>
                    </address>
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Service area</h2>
            <p className={styles.columnText}>
              All Hamilton suburbs and nearby Waikato towns, plus moves across
              New Zealand.
            </p>
            <Link href="/#areas" className={styles.areaLink}>
              See areas we cover
              <ArrowForwardRoundedIcon aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} {siteName}. All rights reserved.</p>
          <p>Proudly local to Hamilton, New Zealand</p>
        </div>
      </Container>

      {sitePhone && (
        <Fab className={styles.fabPhone} href={sitePhone.url} aria-label={`Call ${sitePhone.label}`}>
          <LocalPhoneIcon sx={{ fontSize: "2rem", color: "white" }} />
        </Fab>
      )}
    </footer>
  );
}
