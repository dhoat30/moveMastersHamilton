import Container from "@mui/material/Container";
import LocalPhoneRoundedIcon from "@mui/icons-material/LocalPhoneRounded";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import GetQuoteForm from "@/Components/UI/Forms/GetQuoteForm";
import BeforeAfter from "../../../BeforeAfterSlider/BeforeAfter";
import HeroUSP from "../../../USP/HeroUSP";
import Video from "../../../Video/Video";
import styles from "./FormSection.module.scss";

export default function FormSection({ title, description, usp, graphic, phone }) {
  let media;

  if (graphic?.graphic_type === "image" && graphic.image) {
    const image = graphic.image;
    media = (
      <Image
        src={image.url}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(max-width: 900px) 100vw, 600px"
        className={styles.image}
      />
    );
  }

  if (graphic?.graphic_type === "before_after") {
    media = (
      <BeforeAfter
        data={{
          beforeImage: graphic.before_after_image.before,
          afterImage: graphic.before_after_image.after,
        }}
      />
    );
  }

  if (graphic?.graphic_type === "video") {
    media = (
      <Video
        url={graphic.video.video.url}
        placeholderImage={graphic.video.placeholder_image}
        showCompressedImage
      />
    );
  }

  if (graphic?.graphic_type === "youtube_video") {
    const video = graphic.youtube_video;
    media = (
      <Video
        videoID={video.youtube_id}
        placeholderImage={video.placeholder_image}
        playLabel={video.play_label}
        preload={video.preload}
        sizes="(max-width: 900px) 100vw, 630px"
        showCompressedImage
      />
    );
  }

  return (
    <section className={styles.section} aria-labelledby="moving-hero-title">
      <Container maxWidth="lg">
        <div className={styles.grid}>
          <div className={styles.intro}>
            <Typography id="moving-hero-title" component="h1" className={styles.title}>
              {title}
            </Typography>
            <Typography component="p" className={styles.description}>
              {description}
            </Typography>
            <HeroUSP data={usp} className={styles.benefits} twoColumnsGrid />
            {phone && (
              <a className={styles.phone} href={phone.url}>
                <span className={styles.phoneIcon} aria-hidden="true">
                  <LocalPhoneRoundedIcon fontSize="inherit" />
                </span>
                <span className={styles.phoneText}>
                  <span className={styles.phoneKicker}>Prefer to talk?</span>
                  <span className={styles.phoneNumber}>Call {phone.label}</span>
                </span>
              </a>
            )}
          </div>
          <Paper elevation={0} className={styles.formCard}>
            <GetQuoteForm className={styles.quoteForm} />
          </Paper>
          {media && <div className={styles.media}>{media}</div>}
        </div>
      </Container>
    </section>
  );
}
