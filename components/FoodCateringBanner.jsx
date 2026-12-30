import CateringBanner from "./CateringBanner";

export default function FoodCateringBanner() {
  return (
    <CateringBanner
      id="food"
      media={<img src="/assets/images/food.webp" width="1280" height="1024" alt="Traditional vegetarian thali with dal and baati" loading="lazy" decoding="async" />}
      eyebrow="The menu"
      heading="Food"
      description="Start with a family favourite. Pair a Rajasthani thali with hot dosas, seasonal fruit and a round of fresh mocktails."
      features={["Custom vegetarian menus", "Regional and contemporary cooking", "Courses timed to your celebration"]}
      enquiry={{ label: "Plan your menu", href: "?service=food-catering#events-we-cater", "data-food-menu": true }}
      gallery={{ href: "/assets/images/food.webp", position: 0 }}
    />
  );
}
