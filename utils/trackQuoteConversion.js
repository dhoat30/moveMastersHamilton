export function trackQuoteConversion(moveType) {
  const dataLayer = (window.dataLayer ??= []);
  dataLayer.push({
    event: `move_masters_quote_${moveType}`,
    move_masters_ads_user_data: null,
  });
}
