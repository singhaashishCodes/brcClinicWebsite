import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  Leaf,
  Package,
  ShieldCheck,
} from "lucide-react";
import AddToCartButton from "@/app/components/utils/AddToCartButton";

type ProductDetail = {
  name: string;
  subtitle: string;
  image: string;
  price: number;
  label: string;
  description: string;
  sections: {
    title: string;
    paragraphs?: string[];
    points?: string[];
  }[];
};

const productDetails: Record<string, ProductDetail> = {
  "neem-powder": {
    name: "Neem Leaves Powder",
    subtitle: "Nature's Traditional Goodness",
    image: "/assets/neem2.jpeg",
    price: 499,
    label: "NATURAL WELLNESS",
    description:
      "Neem Leaves Powder is made from the freshly harvested dried leaves, neem has powerful detoxifying properties, supporting skin health, immunity and internal cleansing.",
    sections: [
      {
        title: "About Neem Leaves Powder",
        paragraphs: [
          "नीम के पत्तों का पाउडर ताजे तोड़े गए सूखे पत्तों से बनाया जाता है, नीम में शक्तिशाली विषहरण गुण होते हैं, जो त्वचा के स्वास्थ्य, प्रतिरक्षा और आंतरिक सफाई में सहायक होते हैं।",
          "“Pure Neem Leaves Powder – Nature’s Traditional Support for Daily Wellness.”",
          "Neem Leaves Powder is prepared from premium-quality neem leaves and has been valued in Ayurveda for centuries. Naturally rich in antioxidants and beneficial plant compounds, it supports overall wellness.",
          "Free from artificial additives and preservatives, it is a simple, plant-based addition to a healthy lifestyle.",
        ],
      },
      {
        title: "Uses",
        points: [
          "Supports Natural Detoxification",
          "Promotes Healthy Skin",
          "Supports Immune Health",
          "Helps Maintain Oral Hygiene",
          "Supports Digestive Wellness",
          "Rich in Natural Antioxidants",
        ],
      },
      {
        title: "Product Information",
        points: [
          "Product Name: Dr. BRC Clinic Neem Leaves Powder",
          "Category: Herbal Wellness Beverage",
          "Form: Neem Leaves Powder",
          "Usage: As directed on the product packaging",
          "Storage: Store in a cool, dry place away from direct sunlight.",
          "Weight: 200 grams",
        ],
      },
    ],
  },
  "detox-kadha": {
    name: "Detox Kadha",
    subtitle: "Traditional Herbal Wellness in Every Sip",
    image: "/assets/kadha2.jpeg",
    price: 499,
    label: "HERBAL WELLNESS",
    description:
      "Bring the goodness of traditional herbs into your daily wellness routine with Dr. BRC Clinic Detox Kadha.",
    sections: [
      {
        title: "About Detox Kadha",
        paragraphs: [
          "Detox Kadha is a traditional herbal drink prepared using carefully selected herbs and spices. Inspired by traditional Indian wellness practices, it offers a convenient way to include herbal ingredients in your everyday routine.",
          "Enjoy a warm cup as part of a balanced lifestyle that includes healthy eating, proper hydration, physical activity and adequate sleep.",
        ],
      },
      {
        title: "Why Choose Dr. BRC Clinic Detox Kadha?",
        points: [
          "Traditional Herbal Goodness: Inspired by India's traditional herbal preparations.",
          "Daily Wellness Routine: An easy-to-prepare herbal beverage.",
          "Convenient Preparation: Enjoy it as a warm herbal drink.",
          "Lifestyle Companion: Complements a balanced diet and healthy daily habits.",
          "Quality-Focused Preparation: Developed with attention to ingredient selection and preparation.",
        ],
      },
      {
        title: "How to Prepare",
        points: [
          "Take 2-3 grams of Detox Kadha in a pan.",
          "Add 150 ml of water.",
          "Boil or simmer it for 4 to 5 minutes.",
          "Strain it through a strainer.",
          "Allow it to cool to a comfortable drinking temperature and enjoy.",
        ],
      },
      {
        title: "Who Can Use It?",
        paragraphs: [
          "Adults interested in incorporating traditional herbal beverages into their daily wellness routine may consider this product, subject to ingredient suitability and individual health conditions.",
          "Pregnant or breastfeeding individuals, people with chronic medical conditions, and those taking regular medication should consult a healthcare professional before use.",
        ],
      },
      {
        title: "Product Information",
        points: [
          "Product Name: Dr. BRC Clinic Detox Kadha",
          "Category: Herbal Wellness Beverage",
          "Form: Herbal Kadha",
          "Usage: As directed on the product packaging",
          "Storage: Store in a cool, dry place away from direct sunlight.",
          "Weight: 100 grams",
        ],
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(productDetails).map((slug) => ({ slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = productDetails[slug];

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#102D50] via-[#164C78] to-[#087F8C] px-6 py-14 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <Link
              href="/products"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-100 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Products
            </Link>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              {product.label}
            </p>
            <h1 className="mt-4 text-4xl font-bold md:text-6xl">
              {product.name}
            </h1>
            <h2 className="mt-4 text-xl font-semibold text-cyan-100 md:text-2xl">
              {product.subtitle}
            </h2>
            <p className="mt-6 leading-8 text-blue-100">
              {product.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <p className="text-2xl font-bold">
                ₹{product.price.toLocaleString("en-IN")} only
              </p>
              <AddToCartButton
                product={{
                  id: slug,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                }}
                className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-xl text-xs sm:text-sm font-bold hover:bg-teal-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div className="relative h-72 overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl md:h-[420px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-4"
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-5xl space-y-8">
          {product.sections.map((section, index) => (
            <article
              key={section.title}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-10"
            >
              <div className="mb-5 flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue-900 bg-blue-50 text-blue-700">
                  {index === 0 ? (
                    <Leaf className="w-5 h-5" />
                  ) : index === 1 ? (
                    <ShieldCheck className="w-5 h-5" />
                  ) : index === 2 ? (
                    <ClipboardCheck className="w-5 h-5" />
                  ) : (
                    <Package className="w-5 h-5" />
                  )}
                </span>
                <h2 className="text-2xl font-bold text-[#102D50]">
                  {section.title}
                </h2>
              </div>

              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mb-4 leading-8 text-slate-600 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}

              {section.points && (
                <ul className="mt-5 space-y-4">
                  {section.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-slate-600"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                        <Check className="w-4 h-4" />
                      </span>
                      <span className="leading-7">{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          {slug === "detox-kadha" && (
            <article className="rounded-3xl bg-[#102D50] p-8 text-center text-white md:p-10">
              <h2 className="text-2xl font-bold">
                Make Traditional Wellness a Part of Your Everyday Life!
              </h2>
              <p className="mt-4 leading-7 text-blue-100">
                Choose Dr. BRC Clinic Detox Kadha and add a touch of traditional
                herbal goodness to your daily routine.
              </p>
              <p className="mt-4 font-semibold text-cyan-200">
                Dr. BRC Clinic – The Best Place to Heal Is Your Home
              </p>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-[#102D50] transition hover:bg-cyan-100"
              >
                Contact the Clinic
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          )}
        </div>
      </section>
    </main>
  );
}
