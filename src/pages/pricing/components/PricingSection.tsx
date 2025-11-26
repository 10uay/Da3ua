import FooterPricingSection from "./FooterPricingSection";
import PricingCard from "./PricingCard";



export default function PricingSection() {
  const cards = [
    {
      price: 49,
      people: 1000,
      arrayBuffer: ["1 Certificate Design", "Send to 1000 people", "Send by Email Only", "Simple Control Panel", "Bulk Automated Sending", "support 7/24"],
      planLevel: "basic_plan",
    },
    {
      price: 299,
      people: 10000,
      arrayBuffer: ["10 Certificates Design", "Send to 10.000 people", "Send by Email Only", "Full Control Panel", "Bulk Automated Sending", "support 7/24"],
      planLevel: "premium_plan",
      popular: true
    },
    {
      price: 129,
      people: 3000,
      arrayBuffer: ["3 Certificates Design", "Send to 3000 people", "Send by Email Only", "Full Control Panel", "Bulk Automated Sending", "support 7/24"],
      planLevel: "advanced_plan",
    },
  ]

  return (
    <div className="flex flex-col gap-10 justify-center items-center w-full px-2">
      <div className="flex flex-wrap gap-7 justify-center items-center relative w-full">
        {cards.map((item, index) => (
          <PricingCard
            price={item.price}
            people={item.people}
            arrayBuffer={item.arrayBuffer}
            planLevel={item.planLevel}
            popular={item.popular}
            key={index} />
        ))}
      </div>

      <FooterPricingSection />
    </div>
  )
}
