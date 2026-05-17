import { Pricing } from "@/components/Pricing";

export default function DashboardPricing() {
  return (
    <div className="pb-24">
      <div className="p-8 border-b border-white/5 mb-8">
        <h1 className="text-3xl font-heading font-bold mb-2">Billing & Plans</h1>
        <p className="text-white/50">Manage your subscription and usage.</p>
      </div>
      <Pricing />
    </div>
  );
}
