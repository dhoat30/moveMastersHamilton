"use client";
import React from "react";
import styled from "@emotion/styled";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import EmailCircleIcon from "../Icons/EmailCircleIcon";
import PhoneCircleIcon from "../Icons/PhoneCircleIcon";
import LocationCircleIcon from "../Icons/LocationCircleIcon";
import Image from "next/image";

import Fab from "@mui/material/Fab";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";

import styles from "./Footer.module.scss";

export default function ContactInfo({ contactInfo, className }) {
  const items = contactInfo?.info ?? [];
  if (items.length === 0) return null;
  const phone = items.find(({ url }) => url?.startsWith("tel:"));
  const infoComponent = items.map((info, index) => {
    return (
      <Link href={info.url} key={index} className="info-wrapper">
        <span
          className="image-wrapper"
          style={{ width: "32px", height: "32px" }}
        >
          <Image src={info.icon.url} alt={info.icon.alt} fill />
        </span>

        <Typography variant="body1" component="span" className="label">
          {info.label}
        </Typography>
      </Link>
    );
  });
  return (
    <>
      <Container className={`${className} ${styles.contactContainer}`}>
        <Typography variant="h6" component="div" sx={{ marginBottom: "8px" }}>
          Contact Move Masters
        </Typography>
        {infoComponent}
      </Container>
      {phone && (
        <Fab className={styles.fabPhone} href={phone.url} aria-label={`Call ${phone.label}`}>
          <LocalPhoneIcon sx={{ fontSize: "2rem", color: "white" }} />
        </Fab>
      )}
    </>
  );
}
const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  .info-wrapper {
    display: grid;
    grid-template-columns: 32px 1fr;

    gap: 12px;
    cursor: pointer;
    .label {
      position: relative;
      top: 3px;
    }
    &:hover {
      svg {
        circle {
          fill: var(--light-primary);
        }
      }
      span,
      div {
        color: var(--light-primary);
      }
    }
  }
`;
