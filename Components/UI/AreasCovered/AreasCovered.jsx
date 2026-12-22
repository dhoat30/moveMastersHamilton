import Link from "next/link";
import Container from "@mui/material/Container";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import LocalPhoneRoundedIcon from "@mui/icons-material/LocalPhoneRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import { hamiltonSuburbs, nearbyTowns } from "@/utils/areasCovered";
import { sitePhone } from "@/utils/siteInfo.mjs";
import styles from "./AreasCovered.module.scss";

export default function AreasCovered() {
  return (
    <section className={styles.section} id="areas" aria-labelledby="areas-title">
      <Container maxWidth="lg">
        <div className={styles.grid}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Areas we cover</p>
            <h2 id="areas-title" className={styles.title}>
              Every Hamilton suburb, plus nearby towns
            </h2>
            <p className={styles.description}>
              Moving across the street or across the Waikato? Our local team
              covers all of Hamilton and the towns around it. Moving further?
              We also move homes across New Zealand.
            </p>

            <div className={styles.callout}>
              <p className={styles.calloutTitle}>Not sure if we cover your area?</p>
              <p className={styles.calloutText}>
                Ask us. If you&apos;re near Hamilton, we can most likely help.
              </p>
              <div className={styles.calloutActions}>
                <Link href="/get-free-quote" className={styles.primaryLink}>
                  Get a free quote
                  <ArrowForwardRoundedIcon aria-hidden="true" />
                </Link>
                {sitePhone && (
                  <a href={sitePhone.url} className={styles.phoneLink}>
                    <LocalPhoneRoundedIcon aria-hidden="true" />
                    {sitePhone.label}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className={styles.lists}>
            <div className={styles.group}>
              <div className={styles.groupHeader}>
                <h3 className={styles.groupTitle}>Hamilton suburbs</h3>
                <span className={styles.groupBadge}>All suburbs</span>
              </div>
              <ul className={styles.suburbs}>
                {hamiltonSuburbs.map((suburb) => (
                  <li key={suburb} className={styles.suburb}>{suburb}</li>
                ))}
              </ul>
            </div>

            <div className={styles.group}>
              <div className={styles.groupHeader}>
                <h3 className={styles.groupTitle}>Nearby towns</h3>
              </div>
              <ul className={styles.towns}>
                {nearbyTowns.map((town) => (
                  <li key={town} className={styles.town}>
                    <PlaceRoundedIcon aria-hidden="true" />
                    {town}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
