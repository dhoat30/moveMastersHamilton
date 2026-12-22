import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { siteName } from "@/utils/siteInfo.mjs";
import styles from "./Footer.module.scss";

export default function Copyright() {
  return (
    <div className={styles.copyrightWrapper}>
      <Container maxWidth="xl" className="pt-8 pb-8">
        <Typography variant="body1" component="p" align="center">
          © {siteName}
        </Typography>
      </Container>
    </div>
  );
}
