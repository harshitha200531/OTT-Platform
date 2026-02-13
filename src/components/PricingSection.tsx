import { Check } from "lucide-react";

const plans = [
  {
    name: "Mobile",
    price: "₹149",
    period: "/month",
    features: ["Watch on 1 Mobile", "SD Quality", "Ad-Supported", "Download 5 Titles"],
    popular: false,
  },
  {
    name: "Premium",
    price: "₹499",
    period: "/month",
    features: ["Watch on 4 Devices", "4K + HDR Quality", "No Ads", "Unlimited Downloads", "Live Sports Access"],
    popular: true,
  },
  {
    name: "Annual",
    price: "₹2,999",
    period: "/year",
    features: ["All Premium Features", "4K + Dolby Atmos", "Family Sharing (6)", "Early Access", "Exclusive Content"],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="container max-w-5xl">
        <h2 className="text-4xl md:text-5xl font-display text-foreground text-center mb-3">
          Choose Your Plan
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-md mx-auto">
          Start streaming the best Indian entertainment today
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 md:p-8 border transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "bg-card border-primary shadow-gold"
                  : "bg-secondary/30 border-border hover:border-muted-foreground/30"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-gold text-primary-foreground text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-display tracking-wider text-foreground mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground text-sm">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-lg font-semibold text-sm transition-all ${
                  plan.popular
                    ? "bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
