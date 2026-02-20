import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const demoPassword = await bcrypt.hash("demo1234", 12);
  const demo12345678 = await bcrypt.hash("12345678", 12);

  // Demo accounts (password: 12345678)
  const demoSupplierUser = await prisma.user.upsert({
    where: { email: "demo-supplier@suuqexchange.com" },
    update: { passwordHash: demo12345678 },
    create: {
      email: "demo-supplier@suuqexchange.com",
      passwordHash: demo12345678,
      role: "SUPPLIER",
      name: "Demo Supplier",
    },
  });
  const demoSupplierProfile = await prisma.supplierProfile.upsert({
    where: { userId: demoSupplierUser.id },
    update: { verified: true },
    create: {
      userId: demoSupplierUser.id,
      companyName: "Demo Supply Co",
      description: "Demo supplier account for testing.",
      location: "London, UK",
      verified: true,
    },
  });

  const demoBuyer = await prisma.user.upsert({
    where: { email: "demo-buyer@suuqexchange.com" },
    update: { passwordHash: demo12345678 },
    create: {
      email: "demo-buyer@suuqexchange.com",
      passwordHash: demo12345678,
      role: "BUYER",
      name: "Demo Buyer",
    },
  });

  // Demo inquiry: buyer asks demo supplier
  await prisma.inquiry.create({
    data: {
      buyerId: demoBuyer.id,
      supplierId: demoSupplierProfile.id,
      subject: "Bulk order inquiry",
      message:
        "Hi, I'm interested in placing a large order. Can you provide a quote for 500 units? What would be the lead time and payment terms?",
      quantity: "500 units",
      targetPrice: "Please quote",
      status: "NEW",
    },
  }).catch(() => {}); // ignore if already exists

  // Demo supplier 1: Industrial machinery
  const user1 = await prisma.user.upsert({
    where: { email: "supplier@steelworks.co" },
    update: {},
    create: {
      email: "supplier@steelworks.co",
      passwordHash: demoPassword,
      role: "SUPPLIER",
      name: "Sarah Chen",
    },
  });

  const profile1 = await prisma.supplierProfile.upsert({
    where: { userId: user1.id },
    update: { verified: true },
    create: {
      userId: user1.id,
      companyName: "Steelworks Industrial",
      description:
        "Leading supplier of industrial machinery and metal fabrication equipment. Serving B2B clients across manufacturing, construction, and logistics since 2010.",
      location: "Manchester, UK",
      verified: true,
    },
  });

  // Demo supplier 2: Office supplies
  const user2 = await prisma.user.upsert({
    where: { email: "orders@bizoffice.co.uk" },
    update: {},
    create: {
      email: "orders@bizoffice.co.uk",
      passwordHash: demoPassword,
      role: "SUPPLIER",
      name: "Marcus Webb",
    },
  });

  const profile2 = await prisma.supplierProfile.upsert({
    where: { userId: user2.id },
    update: { verified: true },
    create: {
      userId: user2.id,
      companyName: "BizOffice Supplies",
      description:
        "Wholesale office supplies and furniture for businesses. Stationery, ergonomic furniture, and bulk supplies at competitive prices.",
      location: "London, UK",
      verified: true,
    },
  });

  // Demo supplier 3: Food & beverage
  const user3 = await prisma.user.upsert({
    where: { email: "trade@freshharvest.com" },
    update: {},
    create: {
      email: "trade@freshharvest.com",
      passwordHash: demoPassword,
      role: "SUPPLIER",
      name: "Elena Torres",
    },
  });

  const profile3 = await prisma.supplierProfile.upsert({
    where: { userId: user3.id },
    update: { verified: true },
    create: {
      userId: user3.id,
      companyName: "Fresh Harvest Foods",
      description:
        "Premium fresh produce and specialty ingredients for restaurants, hotels, and catering. Farm-to-business supply chain with same-day delivery.",
      location: "Bristol, UK",
      verified: true,
    },
  });

  // Remove existing demo products so seed is re-runnable
  await prisma.product.deleteMany({
    where: {
      supplierId: { in: [profile1.id, profile2.id, profile3.id] },
    },
  });

  // Create products with images, specs, uses, and B2B trade info
  const productData = [
    {
      supplierId: profile1.id,
      name: "CNC Milling Machine Model X7",
      description:
        "High-precision 3-axis CNC milling machine. Ideal for prototyping and small-batch production. Table size: 1200×600mm.",
      category: "Machinery",
      imageUrl: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800",
      specifications:
        "Working area: 1200 × 600 × 400 mm\nSpindle speed: 8,000–24,000 rpm\nPower: 2.2 kW\nWeight: 1,200 kg\nPrecision: ±0.01 mm",
      uses:
        "Prototyping and small-batch production\nMetal and plastic machining\nEngraving and 3D carving\nTool and die making\nAerospace component manufacturing",
      minimumOrderQty: 1,
      unit: "unit",
      price: "£45,000 - £55,000",
      leadTime: "8-12 weeks",
      paymentTerms: "30% advance, 70% before shipment. T/T or L/C accepted.",
      shippingTerms: "FOB Manchester, UK. CIF available on request.",
      stockStatus: "Made to Order",
    },
    {
      supplierId: profile1.id,
      name: "Industrial Welding Station Pro",
      description:
        "Professional TIG/MIG welding station with auto-darkening helmet and full accessory kit. Suitable for heavy-duty fabrication.",
      category: "Machinery",
      imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
      specifications:
        "Output: 200 A TIG / 250 A MIG\nInput voltage: 400 V 3-phase\nDuty cycle: 60% at 200 A\nWelding thickness: 0.5–12 mm\nDimensions: 650 × 400 × 550 mm",
      uses:
        "Heavy-duty metal fabrication\nStainless steel and aluminium welding\nPipeline and structural steel\nMaintenance and repair workshops\nShipbuilding and offshore",
      minimumOrderQty: 1,
      unit: "unit",
      price: "£2,800 - £3,200",
      leadTime: "4-6 weeks",
      paymentTerms: "T/T, L/C, or 50% advance + 50% before delivery",
      shippingTerms: "FOB Manchester. Worldwide shipping available.",
      stockStatus: "In Stock",
    },
    {
      supplierId: profile1.id,
      name: "Steel Pipe Bender 50mm",
      description:
        "Hydraulic pipe bending machine for steel pipes up to 50mm diameter. Manual operation with digital angle readout.",
      category: "Equipment",
      imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800",
      specifications:
        "Max pipe diameter: 50 mm\nMax wall thickness: 4 mm\nBend angle: 0–180°\nOperating pressure: 63 MPa\nWeight: 85 kg",
      uses:
        "Plumbing and HVAC installations\nExhaust and intake systems\nHandrail and frame bending\nAgricultural machinery\nIndustrial pipework",
      minimumOrderQty: 1,
      unit: "unit",
      price: "£1,200 - £1,500",
      leadTime: "3-5 weeks",
      paymentTerms: "T/T or 40% advance, 60% before shipment",
      shippingTerms: "FOB Manchester. EXW available.",
      stockStatus: "Made to Order",
    },
    {
      supplierId: profile2.id,
      name: "Executive Ergonomic Chair",
      description:
        "Premium ergonomic office chair with lumbar support, adjustable armrests, and breathable mesh backing. Available in black, grey, navy.",
      category: "Furniture",
      imageUrl: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800",
      specifications:
        "Seat height: 42–52 cm (adjustable)\nLoad capacity: 130 kg\nMaterials: Mesh back, foam seat, aluminium base\nArmrests: 4D adjustable\nWarranty: 10 years",
      uses:
        "Executive offices and boardrooms\nHome offices and remote work\nDesign studios and creative spaces\nReception and waiting areas\nCall centres and IT departments",
      minimumOrderQty: 10,
      unit: "pieces",
      price: "£180 - £220 per unit (volume discounts available)",
      leadTime: "2-3 weeks",
      paymentTerms: "Net 30 days for verified accounts. T/T for new customers.",
      shippingTerms: "FOB London. Free delivery UK mainland for orders over £500.",
      stockStatus: "In Stock",
    },
    {
      supplierId: profile2.id,
      name: "Bulk A4 Paper Pack (5000 sheets)",
      description:
        "80gsm white copier paper. Minimum order 5 reams. Free delivery on orders over £200.",
      category: "Stationery",
      imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800",
      specifications:
        "Size: A4 (210 × 297 mm)\nWeight: 80 gsm\nBrightness: 95%\nPack quantity: 5,000 sheets (10 reams)\nAcid-free: Yes",
      uses:
        "Office printing and copying\nDocument archival\nBrochures and reports\nLetterhead and forms\nPackaging and padding",
      minimumOrderQty: 5,
      unit: "packs",
      price: "£12 - £15 per pack (bulk pricing available)",
      leadTime: "1-2 weeks",
      paymentTerms: "Net 30 days. T/T accepted.",
      shippingTerms: "FOB London. Free UK delivery over £200.",
      stockStatus: "In Stock",
    },
    {
      supplierId: profile3.id,
      name: "Organic Salad Greens Box (5kg)",
      description:
        "Mixed salad leaves, rocket, spinach, and herbs. Sourced from local farms. Minimum order 2 boxes.",
      category: "Fresh Produce",
      imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800",
      specifications:
        "Net weight: 5 kg per box\nShelf life: 5–7 days refrigerated\nOrigin: UK (local farms)\nCertification: Organic\nPackaging: Recyclable cardboard",
      uses:
        "Restaurant salad prep and garnishes\nHotel breakfast buffets\nCatering and events\nSandwich bars and delis\nJuice bars and health cafés",
      minimumOrderQty: 2,
      unit: "boxes",
      price: "£18 - £22 per box",
      leadTime: "Same day (orders before 10am)",
      paymentTerms: "Net 15 days for restaurants. COD available.",
      shippingTerms: "Same-day delivery Bristol area. Next-day UK-wide.",
      stockStatus: "In Stock",
    },
    {
      supplierId: profile3.id,
      name: "Chef's Olive Oil 5L Can",
      description:
        "Extra virgin olive oil, cold-pressed. Ideal for professional kitchens. Volume discounts available.",
      category: "Oils & Condiments",
      imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800",
      specifications:
        "Volume: 5 litres\nAcidity: ≤ 0.8%\nExtraction: Cold-pressed, first press\nOrigin: Spain / Italy blend\nStorage: Cool, dark place",
      uses:
        "Sautéing and frying\nSalad dressings and marinades\nBaking and roasting\nFinishing and drizzling\nSauces and dips",
      minimumOrderQty: 6,
      unit: "cans",
      price: "£28 - £32 per can (discounts for 12+ cans)",
      leadTime: "1-2 weeks",
      paymentTerms: "Net 30 days. T/T or L/C accepted.",
      shippingTerms: "FOB Bristol. CIF available for international orders.",
      stockStatus: "In Stock",
    },
  ];

  for (const p of productData) {
    await prisma.product.create({ data: p });
  }

  console.log("✅ Demo data seeded successfully!");
  console.log("   - 3 suppliers (verified)");
  console.log("   - 7 products");
  console.log("   - Demo supplier: demo-supplier@suuqexchange.com / 12345678");
  console.log("   - Demo buyer: demo-buyer@suuqexchange.com / 12345678");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
