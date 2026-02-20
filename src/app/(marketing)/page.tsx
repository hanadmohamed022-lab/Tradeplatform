import { prisma } from "@/lib/db";
import { HeroSection } from "@/components/HeroSection";
import { TrustMetrics } from "@/components/TrustMetrics";
import { ActivityTicker } from "@/components/ActivityTicker";
import { FeaturedSuppliers } from "@/components/FeaturedSuppliers";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { HowItWorks } from "@/components/HowItWorks";
import { CTASection } from "@/components/CTASection";

export default async function LandingPage() {
  const featuredProducts = await prisma.product.findMany({
    include: {
      supplier: {
        select: { id: true, companyName: true, verified: true },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  return (
    <>
      <HeroSection />
      <TrustMetrics />
      <ActivityTicker />
      <FeaturedSuppliers />
      <FeaturedProducts products={featuredProducts} />
      <HowItWorks />
      <CTASection />
    </>
  );
}
