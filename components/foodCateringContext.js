export function readFoodMenuVisit(trigger) {
  if (!trigger?.closest("#events-we-cater") || new URLSearchParams(location.search).get("service") !== "food-catering") return null;
  return history.state?.foodMenuVisit ?? location.href;
}
