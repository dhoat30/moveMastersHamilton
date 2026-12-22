"use client";

import { useEffect, useId, useRef, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Container from "@mui/material/Container";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import ElderlyOutlinedIcon from "@mui/icons-material/ElderlyOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import axios from "axios";
import { useRouter } from "next/navigation";
import GoogleAutocomplete from "@/Components/GoogleMaps/GoogleAutoComplete";
import { useClickIds } from "@/hooks/useClickIds";
import { getQuoteFormData, quoteConsentText, quoteMoveTypes } from "@/utils/getQuoteFormData";
import { trackQuoteConversion } from "@/utils/trackQuoteConversion";
import { sitePhone } from "@/utils/siteInfo.mjs";
import Input from "./InputFields/Input";
import styles from "./FormStyle.module.scss";

const clickIdFields = {
  hs_google_click_id: "gclid",
  gbraid: "gbraid",
  wbraid: "wbraid",
  gads_campaign_id: "gads_campaign_id",
  gads_adgroup_id: "gads_adgroup_id",
  gads_ad_id: "gads_ad_id",
  campaign_name: "campaign_name",
  adgroup_name: "adgroup_name",
  ad_name: "ad_name",
  utm_term: "utm_term",
  utm_matchtype: "utm_matchtype",
  utm_network: "utm_network",
  utm_device: "utm_device",
  utm_content: "utm_content",
  utm_source: "utm_source",
  hs_facebook_click_id: "fbclid",
  fbp: "fbp",
  fbc: "fbc",
  fb_campaign_id: "fb_campaign_id",
  fb_platform: "fb_platform",
  fb_ad_id: "fb_ad_id",
  fb_adset_id: "fb_adset_id",
  fb_site_source: "fb_site_source",
};

const initialDetails = Object.fromEntries(getQuoteFormData.map(({ id }) => [id, ""]));
const moveIcons = {
  single_item: Inventory2OutlinedIcon,
  house: HomeOutlinedIcon,
  office: BusinessOutlinedIcon,
  senior_citizen: ElderlyOutlinedIcon,
};

function getQuotePayload(details, move, clickIds, formName) {
  const fields = {
    firstname: details.firstname,
    email: details.email,
    phone: details.phone,
    property_type: move.propertyType,
    services_required: move.label,
    pick_up_address: details.pickUpAddress,
    drop_off_address: details.dropOffAddress,
    message: details.message,
  };

  return {
    email: details.email,
    formName,
    message: [
      `Move type: ${move.label}`,
      `Moving from: ${details.pickUpAddress}`,
      `Moving to: ${details.dropOffAddress}`,
      `First name: ${details.firstname}`,
      `Email: ${details.email}`,
      `Phone: ${details.phone}`,
      `Message: ${details.message}`,
    ].join("\n"),
    hubspotFormID: process.env.NEXT_PUBLIC_HUBSPOT_GET_QUOTE_FORM,
    hubspotFormObject: [
      ...Object.entries(clickIdFields).map(([name, key]) => ({ name, value: clickIds[key] || "" })),
      ...Object.entries(fields).map(([name, value]) => ({ name, value })),
    ],
  };
}

export default function GetQuoteForm({
  className = "",
  formName = "Move Masters quote request",
  title = "Get a free moving quote",
  hideTitle = false,
}) {
  const router = useRouter();
  const { clickIds } = useClickIds();
  const id = useId();
  const stepHeading = useRef(null);
  const focusStep = useRef(false);
  const sending = useRef(false);
  const [step, setStep] = useState(1);
  const [moveType, setMoveType] = useState("");
  const [details, setDetails] = useState(initialDetails);
  const [errors, setErrors] = useState({});
  const [allowAdsMeasurement, setAllowAdsMeasurement] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sendError, setSendError] = useState(false);

  useEffect(() => {
    if (focusStep.current) {
      stepHeading.current?.focus();
      focusStep.current = false;
    }
  }, [step]);

  function goToStep(nextStep) {
    focusStep.current = true;
    setStep(nextStep);
  }

  function updateField(fieldId, value) {
    setDetails((current) => ({ ...current, [fieldId]: value }));
    setErrors((current) => current[fieldId] ? { ...current, [fieldId]: false } : current);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending.current) return;

    const move = quoteMoveTypes.find(({ value }) => value === moveType);
    if (!move) {
      setErrors({ moveType: true });
      return;
    }
    if (step === 1) {
      goToStep(2);
      return;
    }

    const invalidFields = getQuoteFormData.filter(
      (field) => field.required && !field.validation(details[field.id]),
    );
    setErrors(Object.fromEntries(invalidFields.map((field) => [field.id, true])));
    if (invalidFields.length) {
      document.getElementById(`${id}-${invalidFields[0].id}`)?.focus();
      return;
    }

    sending.current = true;
    setLoading(true);
    setSendError(false);

    const cleanedDetails = Object.fromEntries(
      Object.entries(details).map(([key, value]) => [key, value.trim()]),
    );
    const payload = getQuotePayload(cleanedDetails, move, clickIds, formName);
    const deliveries = await Promise.allSettled([
      axios.post("/api/submit-hubspot-form", payload),
      axios.post("/api/sendmail", {
        email: payload.email,
        formName: payload.formName,
        message: payload.message,
      }),
    ]);
    const delivered = deliveries.some(
      (delivery) => delivery.status === "fulfilled" && delivery.value.data?.success === true,
    );

    if (!delivered) {
      sending.current = false;
      setLoading(false);
      setSendError(true);
      return;
    }

    try {
      await trackQuoteConversion(move.value, cleanedDetails, allowAdsMeasurement);
    } finally {
      router.push("/form-submitted/thank-you");
    }
  }

  return (
    <Container className={`${className} ${styles.container}`} maxWidth="xl">
      <Box component="form" noValidate onSubmit={handleSubmit} className={styles.inputWrapper}>
        {!hideTitle && (
          <Typography variant="h4" component="h2" className="title mt-8 mb-16 center-align">
            {title}
          </Typography>
        )}

        <div className={styles.progress}>
          <div className={styles.progressTrack} aria-hidden="true" data-step={step}>
            <span />
            <span />
          </div>
          <Typography variant="body2">Step {step} of 2</Typography>
        </div>
        <Typography
          ref={stepHeading}
          tabIndex={-1}
          id={`${id}-step-heading`}
          variant="h6"
          component={hideTitle ? "h2" : "h3"}
          className={styles.stepHeading}
        >
          {step === 1 ? "What are you moving?" : "Where are you moving?"}
        </Typography>

        {step === 1 ? (
          <>
            <FormControl error={Boolean(errors.moveType)} fullWidth>
              <RadioGroup
                aria-labelledby={`${id}-step-heading`}
                aria-describedby={errors.moveType ? `${id}-move-error` : undefined}
                aria-required="true"
                name={`${id}-move-type`}
                value={moveType}
                onChange={(event) => {
                  setMoveType(event.target.value);
                  setErrors({});
                }}
                className={styles.moveOptions}
              >
                {quoteMoveTypes.map((move) => {
                  const Icon = moveIcons[move.value];
                  return (
                    <FormControlLabel
                      key={move.value}
                      value={move.value}
                      className={styles.moveOption}
                      control={<Radio size="small" color="primary" />}
                      disableTypography
                      label={
                        <span className={styles.moveLabel}>
                          <Icon aria-hidden="true" />
                          <span>{move.label}</span>
                        </span>
                      }
                    />
                  );
                })}
              </RadioGroup>
              {errors.moveType && (
                <FormHelperText id={`${id}-move-error`}>Select the type of move you need.</FormHelperText>
              )}
            </FormControl>
            <Button
              type="submit"
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              fullWidth
              className={styles.continue}
            >
              Continue
            </Button>
          </>
        ) : (
          <>
            {getQuoteFormData.map((field) => field.type === "address" ? (
              <GoogleAutocomplete
                key={field.id}
                className="mt-16"
                label={field.label}
                value={details[field.id]}
                onChange={(value) => updateField(field.id, value)}
                onSelect={({ formattedAddress }) => updateField(field.id, formattedAddress)}
              />
            ) : (
              <Input
                key={field.id}
                id={`${id}-${field.id}`}
                lightTheme
                label={field.label}
                type={field.type}
                value={details[field.id]}
                onChange={(event) => updateField(field.id, event.target.value)}
                onBlur={field.required ? (event) => setErrors((current) => ({
                  ...current,
                  [field.id]: !field.validation(event.target.value),
                })) : undefined}
                required={field.required}
                autoComplete={field.autoComplete}
                isInvalid={Boolean(errors[field.id])}
                errorMessage={field.errorMessage}
              />
            ))}

            <Typography variant="body2" className="mt-16">{quoteConsentText}</Typography>
            <FormControlLabel
              control={
                <Checkbox
                  checked={allowAdsMeasurement}
                  onChange={(event) => setAllowAdsMeasurement(event.target.checked)}
                  color="secondary"
                />
              }
              label={
                <Typography variant="body2">
                  Allow Move Masters to share my hashed email and phone number with Google for ad measurement.
                </Typography>
              }
              className="mt-8"
            />
            <Stack direction="row" spacing={2} className="mt-16">
              <Button type="button" variant="outlined" disabled={loading} onClick={() => goToStep(1)}>
                Back
              </Button>
              <Button type="submit" variant="contained" loading={loading}>Request a quote</Button>
            </Stack>
            {sendError && (
              <Alert severity="error" className="mt-16">
                We couldn’t send your quote request. Please try again.
              </Alert>
            )}
          </>
        )}
        <div className={styles.quoteSupport}>
          {sitePhone && (
            <a className={styles.callLink} href={sitePhone.url}>
              <LocalPhoneOutlinedIcon aria-hidden="true" />
              <span>Prefer to talk? <strong>{sitePhone.label}</strong></span>
            </a>
          )}
          <div className={styles.reassurance}>
            <Typography variant="body2">Honest advice · Free quote · No obligation</Typography>
            <Typography variant="body2" className={styles.privacyNote}>
              <LockOutlinedIcon aria-hidden="true" />
              Your enquiry goes to the Move Masters team.
            </Typography>
          </div>
        </div>
      </Box>
    </Container>
  );
}
