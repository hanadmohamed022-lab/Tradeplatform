"use client";

const activities = [
  "Acme Corp just listed 50 new products",
  "TechSupply verified their profile",
  "GlobalTrade connected with 3 new buyers",
  "IndustrialParts received 5 inquiries",
  "ManufacturingHub updated their catalog",
  "TradePartners completed a transaction",
  "BusinessConnect verified their credentials",
  "SupplyChain added 20 new products",
];

export function ActivityTicker() {
  const duplicatedActivities = [...activities, ...activities];

  return (
    <section className="bg-primary-navy py-4 overflow-hidden">
      <div className="relative">
        <div className="flex animate-scroll-ticker gap-8 whitespace-nowrap">
          {duplicatedActivities.map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-emerald-400 text-sm font-medium"
            >
              <div className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{activity}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
