    
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FAQAccordion from "@/app/components/FAQAccordion";

const therapyDetails: Record<
  string,
  {
    title: string;
    subtitle: string;
    image: string;
    intro: string;
    sections: {
      heading: string;
      paragraphs?: string[];
      points?: string[];
      note?: string;
      subsections?: {
        heading: string;
        subheading?: string;
        subheading2?: string;
        paragraphs?: string[];
        description?: string;
        description2?: string;
        points?: string[];
        points2?: string[];
        note?: string;
      }[];
    }[];
  }
> = {
 
ayurveda: {
  title: "Ayurveda",
  subtitle: "A Natural Approach to Better Health & Wellness",
  image: "/assets/ayurveda.jpeg",
  intro:
    "Understanding Your Body. Supporting Its Natural Balance. Ayurveda is one of India's oldest traditional systems of medicine. The word Ayurveda comes from two Sanskrit words: Ayur (Life) and Veda (Knowledge), meaning 'The Science of Life.'",
  sections: [
    {
      heading: "Understanding Ayurveda",
      paragraphs: [
        "Unlike an approach that focuses only on individual symptoms, Ayurveda traditionally looks at the person as a whole. It considers your body, digestion, daily routine, food habits, sleep, mental well-being and lifestyle to understand your overall health.",
        "At Dr. BRC Clinic, we believe that healthcare should be personalized. Our Ayurvedic approach focuses on understanding your individual health needs and providing suitable guidance through traditional Ayurvedic principles.",
      ],
    },
    {
      heading: "How Does Ayurveda Work?",
      paragraphs: [
        "According to Ayurvedic principles, good health is associated with maintaining harmony between three fundamental functional energies known as Vata, Pitta and Kapha, collectively called Tridosha.",
      ],
      points: [
        "Vata: Traditionally associated with movement, circulation and nervous system functions.",
        "Pitta: Associated with digestion, metabolism and transformation.",
        "Kapha: Associated with structure, stability, lubrication and strength.",
        "Ayurveda also considers digestive capacity (Agni), body tissues (Dhatu) and elimination processes (Mala) while assessing health.",
      ],
    },
    {
      heading: "How Can Ayurveda Support Your Health?",
      paragraphs: [
        "Ayurvedic care may incorporate different approaches depending on your individual needs:",
      ],
      points: [
        "Personalized Ayurvedic Diet: Food is an important part of traditional Ayurvedic healthcare. Appropriate dietary choices, meal timings and eating habits are suggested according to individual needs.",
        "Herbal Formulations: Selected Ayurvedic herbal preparations may be recommended by a qualified practitioner according to your health assessment. Their suitability, dosage and possible interactions should always be considered.",
        "Lifestyle Modification: Ayurveda emphasizes maintaining a healthy daily routine, regular sleep, physical activity and mindful eating habits.",
        "Traditional Ayurvedic Therapies: Certain traditional therapies may be recommended when appropriate to support comfort, relaxation and overall well-being.",
        "Digestive Health and Metabolic Wellness: Ayurvedic principles give importance to digestive health and metabolic functions. Dietary and lifestyle guidance may be incorporated to support healthy daily functioning.",
      ],
    },
    {
      heading: "Our Ayurvedic Approach at Dr. BRC Clinic",
      paragraphs: [
        "At Dr. BRC Clinic, we aim to make traditional healthcare guidance practical and accessible from the comfort of your home.",
        "Our approach may include:",
      ],
      points: [
        "Understanding your health concerns and medical history.",
        "Reviewing available medical reports and prescriptions.",
        "Personalized Ayurvedic dietary recommendations.",
        "Suitable herbal guidance under professional supervision.",
        "Lifestyle and daily-routine modifications.",
        "Follow-up guidance and progress monitoring according to your selected care plan.",
      ],
    },
    {
      heading: "Why Consider Ayurveda?",
      paragraphs: [
        "Ayurveda offers a traditional, holistic perspective on health by emphasizing the relationship between food, lifestyle, digestion, daily habits and overall well-being.",
        "It can be considered as part of an individualized healthcare approach, depending on the condition and available evidence.",
      ],
    },
    {
      heading: "Begin Your Personalized Health Journey",
      paragraphs: [
        "Your health deserves individual attention. Let our team understand your concerns and guide you towards a suitable healthcare approach.",
        "Dr. BRC Clinic – The Best Place to Heal Is Your Home.",
      ],
    },
  ],
},



  naturopathy: {
    title: "Naturopathy",
    subtitle: "Supporting Your Health Through Nature",
    image: "/assets/naturalpathy.jpeg",
    intro:
      "A Natural Approach to Healthy Living, Balance & Well-Being. Naturopathy is a traditional system of healthcare that emphasizes the relationship between the human body, nature and a healthy lifestyle.",
    sections: [
      {
        heading: "Understanding Naturopathy",
        paragraphs: [
          "It is based on the principle that the body has natural mechanisms to maintain and restore health. Naturopathy aims to support these mechanisms through appropriate nutrition, physical activity, rest, stress management and selected natural therapies.",
          "Rather than focusing only on symptoms, naturopathy takes a holistic approach by considering food habits, sleep patterns, physical activity, daily routine and overall lifestyle.",
          "At Dr. BRC Clinic, our approach focuses on understanding individual health concerns and providing practical, personalized guidance that can be followed from the comfort of your home.",
        ],
      },
      {
        heading: "How Does Naturopathy Work?",
        paragraphs: [
          "Naturopathy emphasizes creating healthier conditions for the body through natural lifestyle practices.",
        ],
        points: [
          "Nutrition and Food Therapy – A suitable dietary routine focuses on balanced nutrition, appropriate meal timings, hydration and healthy eating habits according to individual requirements.",
          "Hydrotherapy (Water Therapy) – The therapeutic use of water through selected applications such as baths, compresses and other water-based techniques.",
          "Mud Therapy – A traditional practice involving the external application of suitable mud, generally used as a complementary wellness practice.",
          "Sunlight and Fresh Air – Sensible exposure to natural daylight and spending time outdoors can support healthy sleep-wake rhythms and general well-being.",
          "Yoga, Breathing and Physical Activity – Gentle exercise, yoga, stretching and breathing practices may support flexibility, physical fitness and relaxation.",
          "Rest and Lifestyle Modification – Adequate sleep, consistent daily routines, stress management and healthy habits are important parts of naturopathic care.",
        ],
      },
      {
        heading: "How Can Naturopathy Support Your Health?",
        points: [
          "Healthy eating habits and nutritional balance.",
          "Better sleep and daily routine management.",
          "Physical fitness and flexibility.",
          "Stress management and relaxation.",
          "General digestive and metabolic wellness.",
          "Healthy lifestyle habits for long-term well-being.",
        ],
        paragraphs: [
          "The effectiveness of individual therapies varies, and naturopathy should not be considered a guaranteed cure for medical conditions.",
        ],
      },
      {
        heading: "Our Naturopathic Approach at Dr. BRC Clinic",
        paragraphs: [
          "At Dr. BRC Clinic, we aim to make natural healthcare guidance accessible through personalized, home-based care.",
        ],
        points: [
          "Understanding your health concerns and medical history.",
          "Reviewing available medical reports and prescriptions.",
          "Personalized diet and nutrition guidance.",
          "Suitable naturopathic home therapies.",
          "Daily routine and Circadian Chart recommendations.",
          "Guidance on hydration, sleep and physical activity.",
          "Regular virtual follow-ups and progress monitoring according to your selected care plan.",
        ],
      },
      {
        heading: "Why Consider Naturopathy?",
        paragraphs: [
          "Naturopathy encourages you to become more aware of your daily habits and their relationship with your overall health. It promotes a balanced lifestyle by bringing together nutrition, movement, rest and selected natural therapies.",
          "The goal is to help you develop healthier habits that can become a sustainable part of your everyday life.",
        ],
      },
    ],
  },

 

"dip-diet": {
  title: "DIP Diet",
  subtitle: "Disciplined and Intelligent Person's Diet",
  image: "/assets/diet.jpeg",
  intro:
    "The DIP Diet, also known as the Disciplined and Intelligent Person's Diet, is a dietary approach introduced by Dr. Biswaroop Roy Chowdhury. It focuses on incorporating fresh, natural, and minimally processed foods into everyday meals.",
  sections: [
    {
      heading: "What Is the DIP Diet?",
      paragraphs: [
        "The DIP Diet, also known as the Disciplined and Intelligent Person's Diet, is a dietary approach introduced by Dr. Biswaroop Roy Chowdhury. It focuses on incorporating fresh, natural, and minimally processed foods into everyday meals.",
        "The approach gives importance to seasonal fruits, raw vegetables, salads, nuts, seeds, and simple home-cooked vegetarian meals. It encourages mindful eating, appropriate meal portions, and healthier food choices.",
        "The primary idea behind the DIP Diet is to make nutritious eating a simple and consistent part of daily life.",
      ],
    },
    {
      heading: "Why Is Balanced Nutrition Important?",
      paragraphs: [
        "Our bodies require a combination of essential nutrients to function properly. These include carbohydrates, proteins, healthy fats, vitamins, minerals, and fibre.",
        "A balanced eating pattern supports energy levels, digestion, immunity, muscle maintenance, and overall well-being.",
        "Regular consumption of highly processed foods and excessive added sugar may negatively affect health. Choosing a variety of whole foods can help improve overall dietary quality and support long-term wellness.",
      ],
    },
    {
      heading: "Step-by-Step DIP Diet Chart",
      paragraphs: [
        "The DIP Diet follows a structured meal pattern that gives importance to fruits and vegetables before the main meal.",
        "Below is an overview of the dietary schedule described in the Dr. BRC approach.",
      ],
      subsections: [
        {
          heading: "1. Breakfast (7:00 AM – 9:00 AM)",
          subheading: "Plate 1: Seasonal Fruits",
          points: [
            "Include 3–5 varieties of seasonal fruits.",
            "Suggested quantity: Body weight (in kg) × 10 grams.",
            "Example: A person weighing 50 kg would consume approximately 500 grams of fruit.",
          ],
          subheading2: "Plate 2: Main Breakfast",
          description:
            "Choose a simple homemade meal or millet-based preparation, such as:",
          points2: [
            "Vegetable poha",
            "Daliya",
            "Upma",
            "Other homemade millet recipes",
          ],
        },
        {
          heading: "2. Lunch (1:00 PM – 2:00 PM)",
          subheading: "Plate 1: Fresh Vegetable Salad",
          points: [
            "Include 3–5 varieties of seasonal vegetables.",
            "Suggested quantity: Body weight (in kg) × 5 grams.",
            "Example: For a person weighing 50 kg, the suggested quantity is approximately 250 grams.",
            "Vegetable options may include cucumber, carrot, tomato, radish, and other seasonal vegetables.",
          ],
          subheading2: "Plate 2: Main Lunch",
          description:
            "Choose a simple homemade vegetarian meal, such as:",
          points2: [
            "Dal and rice",
            "Chapati with vegetables",
            "Vegetable khichdi",
            "Dhokla",
            "Daliya",
          ],
        },
        {
          heading: "3. Dinner (Preferably Before Sunset)",
          paragraphs: [
            "The DIP Diet approach recommends having dinner early in the evening.",
          ],
          subheading: "Plate 1: Fruits and Vegetables",
          description:
            "The suggested quantities depend on the dinner pattern:",
           points: [
            "Include 3–5 varieties of seasonal vegetables.",
            "Suggested quantity: Body weight (in kg) × 5 grams.",
            "Example: For a person weighing 50 kg, the suggested quantity is approximately 250 grams.",
            "Vegetable options may include cucumber, carrot, tomato, radish, and other seasonal vegetables.",
          ],
          subheading2: "Plate 2: Homemade Vegetable Soup",
          description2:
            "A simple homemade vegetable soup can be included as the second part of the meal.",
              points2: [
            "Dal and rice",
            "Chapati with vegetables",
            "Vegetable khichdi",
            "Dhokla",
            "Daliya",
          ],
          note:
            "Important: The prescribed approach suggests eating Plate 2 immediately after finishing Plate 1, without a gap.",
        },
      ],
      note:
        "Note: These quantities and meal timings describe the DIP Diet approach and are not universal nutritional requirements. Individual dietary needs vary.",
    },
    {
      heading:
        "Why Does the DIP Diet Emphasize Fruits and Vegetables Before Meals?",
      paragraphs: [
        "An important feature of this dietary approach is eating raw fruits and vegetables before the main meal.",
        "Some reasons for including them are:",
      ],
      points: [
        "1. Rich in Essential Nutrients: Fresh produce provides vitamins, minerals, antioxidants, and other beneficial plant compounds.",
        "2. Supports Digestive Health: Fruits and vegetables contain dietary fibre, which supports regular bowel movements and digestive health.",
        "3. Helps With Portion Awareness: Starting a meal with fibre-rich foods may help promote fullness and make it easier to manage overall food intake.",
        "4. Supports Cardiovascular Health: Some vegetables contain natural dietary nitrates, which the body can convert into nitric oxide. Nitric oxide plays a role in regulating blood vessel function.",
        "5. Adds Variety to Everyday Meals: Eating different seasonal fruits and vegetables introduces a wider range of nutrients into the daily diet.",
      ],
    },
    {
      heading: "How to Begin Following the DIP Diet",
      subsections: [
        {
          heading: "Start Your Morning With Seasonal Fruits",
          paragraphs: [
            "The DIP Diet recommends beginning the day with fresh fruits. Different varieties can provide fibre, vitamins, minerals, and hydration.",
            "Some suitable options include:",
          ],
          points: [
            "Apple",
            "Papaya",
            "Banana",
            "Orange",
            "Guava",
            "Watermelon",
            "Seasonal berries",
            "Try to include different varieties rather than depending on only one fruit.",
          ],
        },
        {
          heading: "Include Raw Vegetables Before Main Meals",
          paragraphs: [
            "Fresh salads are an important part of the DIP Diet pattern.",
            "You can prepare a colourful salad using:",
          ],
          points: [
            "Cucumber",
            "Carrot",
            "Tomato",
            "Beetroot",
            "Radish",
            "Seasonal leafy vegetables",
            "Wash vegetables properly before consumption.",
          ],
        },
        {
          heading: "Prefer Simple Homemade Meals",
          paragraphs: [
            "For lunch and dinner, the approach focuses on uncomplicated vegetarian preparations.",
            "Homemade meals can include dal, rice, chapati, seasonal vegetables, khichdi, and millet-based dishes.",
            "Try to limit excessive oil, deep-fried foods, and heavily processed ingredients.",
          ],
        },
        {
          heading: "Maintain an Early Dinner Routine",
          paragraphs: [
            "The DIP Diet encourages eating dinner early, preferably before sunset.",
            "Maintaining a consistent meal schedule may help establish a regular daily routine. However, meal timing should also suit an individual's nutritional requirements, work schedule, and health condition.",
          ],
        },
      ],
    },
    {
      heading: "Healthy Snack Options",
      paragraphs: [
        "If you feel hungry between meals, some nutritious snack choices include:",
      ],
      points: [
        "Almonds and walnuts",
        "Pumpkin and sunflower seeds",
        "Fresh seasonal fruits",
        "Sprouts",
        "Raisins and other dry fruits",
        "Coconut",
        "Boiled chickpeas",
        "Roasted peas and beans",
        "Choose appropriate portions and consider your individual nutritional needs.",
      ],
    },
    {
      heading:
        "Potential Benefits of a Fruit- and Vegetable-Rich Diet",
      paragraphs: [
        "A dietary pattern that includes a variety of fruits, vegetables, nuts, seeds, and minimally processed foods may offer several health benefits.",
      ],
      points: [
        "1. Better Digestive Health: Dietary fibre from fruits, vegetables, and legumes supports digestion and helps maintain healthy bowel movements.",
        "2. Supports Healthy Weight Management: Fibre-rich foods can promote fullness and help people manage their overall calorie intake when combined with an appropriate eating pattern.",
        "3. Improved Nutrient Intake: A diverse selection of plant foods provides several essential micronutrients and beneficial plant compounds.",
        "4. Supports Heart Health: Eating more fruits, vegetables, and whole plant foods can contribute to a heart-healthy dietary pattern.",
        "5. Helps Maintain Energy Levels: Balanced meals containing appropriate amounts of carbohydrates, proteins, and fats help provide energy throughout the day.",
        "6. Supports Overall Wellness: Healthy eating habits, together with physical activity, adequate sleep, and other positive lifestyle practices.",
      ],
    },
    {
      heading: "Foods the DIP Diet Recommends Limiting or Avoiding",
      paragraphs: [
        "The DIP Diet emphasizes fresh and minimally processed plant foods. In the Dr. BRC approach, certain foods are described as VIP Foods and are discouraged.",
        "These include:",
      ],
      points: [
        "Meat and animal-based foods",
        "Milk and dairy products",
        "Packaged and highly processed snacks",
        "Foods containing excessive added sugar",
        "Sugary beverages and soft drinks",
        "Alcoholic beverages",
        "The overall emphasis is on replacing highly processed food choices with fresh, naturally occurring food options.",
      ],
    },
    {
      heading:
        "Conclusion: Make Healthy Eating Part of Your Daily Routine",
      paragraphs: [
        "The DIP Diet introduced by Dr. Biswaroop Roy Chowdhury presents a structured approach to everyday eating, with an emphasis on seasonal fruits, fresh vegetables, salads, and simple homemade meals.",
        "Its focus on natural foods and mindful eating can encourage people to pay greater attention to their daily food choices.",
        "However, no single dietary plan is suitable for everyone. Nutritional requirements differ according to age, activity level, medical history, and individual health needs. Anyone considering a major dietary change should consult a qualified healthcare professional or registered dietitian.",
        "At Dr BRC Clinic, we believe that informed food choices and consistent healthy habits are important parts of maintaining overall wellness.",
      ],
    },
    {
      heading: "Frequently Asked Questions (FAQs)",
      points: [
        "Who introduced the DIP Diet? The DIP Diet, meaning Disciplined and Intelligent Person's Diet, was introduced by Dr. Biswaroop Roy Chowdhury.",
        "What foods are included in the DIP Diet? The approach emphasizes seasonal fruits, raw vegetables, salads, nuts, seeds, sprouts, homemade vegetable soups, and simple vegetarian meals.",
        "What foods are discouraged in the DIP Diet? The Dr. BRC approach discourages meat, dairy products, packaged foods, sugary beverages, and alcohol.",
        "Can the DIP Diet help with weight management? A diet rich in fruits, vegetables, and fibre may support weight management by promoting fullness and helping regulate overall food intake. Results vary from person to person.",
      ],
    },
  ],
},


"grad-therapy": {
  title: "GRAD Therapy",
  subtitle: "Gravitational Resistance and Diet-Based Approach",
  image: "/assets/grad.jpeg",
  intro:
    "GRAD stands for Gravitational Resistance and Diet-based approach. The uploaded material describes it as a protocol developed by Dr. Biswaroop Roy Chowdhury, combining dietary guidance with physical practices such as hot water immersion and head-down tilt positioning.",
  sections: [
    {
      heading: "What Is GRAD Therapy?",
      paragraphs: [
        "The approach described in the material combines lifestyle and dietary practices with selected physical techniques. It is usually discussed alongside the DIP Diet.",
        "The two physical practices described are hot water immersion and a posture technique called Head-Tilt Down (HTD) therapy.",
      ],
    },
    {
      heading: "Hot Water Immersion Therapy",
      paragraphs: [
        "The uploaded material describes immersion in warm water as one component of the GRAD approach. It discusses warmth, relaxation and changes in blood flow near the immersed areas.",
        "The specific method, water temperature and suitability require individual assessment and appropriate supervision. Hot water immersion is not suitable for everyone.",
      ],
    },
    {
      heading: "Head-Tilt Down (HTD) Therapy",
      paragraphs: [
        "HTD is described as a positioning technique in which a person lies on a specially arranged surface with the head and abdomen positioned lower than the lower body.",
        "The source proposes that this position changes blood distribution. However, claims that this technique restores kidney function, replaces dialysis or treats serious diseases are not established medical outcomes.",
      ],
    },
    
   
    {
  heading: "Lower Leg Hot Water Immersion Therapy",
  paragraphs: [
    "Lower Leg Hot Water Immersion Therapy is a wellness practice that involves immersing the lower legs in comfortably warm water. The water is generally described as covering the legs up to the knees.",
    "The warmth may help relax the muscles, provide temporary comfort, and create a soothing experience. The temperature and suitability of the procedure should be assessed individually by a qualified practitioner.",
  ],
},


  ],
},

"zero-volt-therapy": {
  title: "Zero Volt Therapy",
  subtitle: "Understanding Grounding and Its Role in Natural Wellness",
  image: "/assets/zerofolt.jpeg",
  intro:
    "Zero Volt Therapy, introduced by Dr. Biswaroop Roy Chowdhury, is an approach focused on reconnecting the human body with the Earth's surface through a practice known as grounding or earthing.",
  sections: [
    {
      heading: "What Is Zero Volt Therapy?",
      paragraphs: [
        "The approach is based on the idea that direct contact with the Earth's surface may help balance the body's electrical potential.",
        "The term Zero Volt refers to the concept of bringing the body's electrical potential closer to that of the Earth.",
        "It encourages people to reconnect with nature through activities such as walking barefoot on grass, sitting on soil and spending time in natural surroundings.",
      ],
    },
    {
      heading: "Zero Volt Therapy and Grounding",
      paragraphs: [
        "Grounding, also called earthing, is the practice of making direct physical contact with the Earth's surface.",
      ],
      points: [
        "Walking barefoot on clean grass.",
        "Standing on natural soil or sand.",
        "Sitting or lying on the ground.",
        "Gardening with your hands in the soil.",
        "Walking in safe natural water environments.",
      ],
    },
    {
      heading: "How Does Zero Volt Therapy Work?",
      paragraphs: [
        "The basic idea relates to the electrical connection between the human body and the Earth. Grounding research has explored whether this connection may influence certain physiological processes.",
        "The theory promoted in Zero Volt Therapy suggests that the exchange of electrons between the Earth and the body may help neutralize free radicals and support the body's natural balance.",
        "However, the proposed health effects are still being studied. There is not enough strong scientific evidence to establish that Zero Volt Therapy can treat or cure diseases.",
      ],
    },
    {
      heading: "Potential Areas Being Explored",
      points: [
        "Sleep: Preliminary research has explored possible relationships between grounding and sleep patterns.",
        "Stress Management: Spending time outdoors and connecting with nature can provide opportunities for relaxation.",
        "Physical Comfort: Some preliminary studies have investigated possible relationships with muscle discomfort and pain.",
        "Blood Circulation: Research has examined possible effects on certain blood-related measurements.",
        "Overall Well-Being: Outdoor activities can encourage movement and connection with nature.",
      ],
    },
    {
      heading: "How to Practise Zero Volt Therapy",
      points: [
        "Walk barefoot on clean, safe grass.",
        "Spend time sitting or standing on natural soil or sand.",
        "Try gardening and working with natural soil.",
        "Spend time near clean natural water, avoiding slippery surfaces and strong currents.",
        "Sit or relax outdoors in a clean and safe natural environment.",
      ],
    },
    {
      heading: "How Much Time Should You Spend Grounding?",
      paragraphs: [
        "The source suggests that beginners may start with 15–30 minutes and gradually adjust their outdoor time according to comfort.",
        "Some practices suggest longer sessions of 2–3 hours daily, but there is no scientifically established grounding duration that guarantees health benefits. Consistency, comfort and safety should be priorities.",
      ],
    },
    {
      heading: "What Is the Best Time to Practise Grounding?",
      points: [
        "Morning: Enjoy a refreshing outdoor routine.",
        "Evening: Spend time outdoors to relax after daily activities.",
        "During the Day: Gardening, walking in a park or sitting in a natural environment are other options.",
      ],
    },
    {
      heading: "Frequently Asked Questions",
      points: [
        "What is grounding or earthing? It is direct physical contact with the Earth's surface.",
        "How can I practise it? Walking barefoot on clean grass, gardening and sitting outdoors are common examples.",
        "What is the recommended duration? You may begin with 15–30 minutes if comfortable. No ideal duration has been scientifically established.",
        "What products are associated with Zero Volt Therapy? The source mentions Zero Volt Bedsheets, Foot Mats, Sandals and Yoga Mats.",
        "Can grounding be part of a healthy lifestyle? Outdoor activities can complement balanced nutrition, exercise, adequate sleep and appropriate healthcare.",
      ],
    },
  ],
},


 
panchakarma: {
  title: "Panchakarma ",
  subtitle: "Supporting Your Body Through Traditional Ayurvedic Therapies.",
  image: "/assets/panchkarma.jpeg",
  intro:
    "Panchakarma is a traditional Ayurvedic cleansing and rejuvenation approach that involves a series of specialized therapies designed to support the body's natural balance and overall well-being. Rooted in ancient Ayurvedic principles, it may include therapies such as Abhyanga (oil massage), Swedana (herbal steam therapy), and other procedures selected according to an individual's needs. At Dr. BRC Clinic, we emphasize personalized guidance based on health history, lifestyle, and individual suitability. Panchakarma procedures should always be performed under the supervision of a qualified Ayurvedic practitioner. It is a complementary wellness approach and should not replace necessary medical treatment.",
  sections: [
    {
      heading: "What Is Panchakarma?",
      paragraphs: [
        "Panchakarma is a traditional Ayurvedic system of therapies intended to support cleansing, balance, and rejuvenation. The procedures are selected according to an individual's constitution and health needs."
      ]
    },
    {
      heading: "Common Panchakarma Therapies",
      points: [
        "Abhyanga – Traditional Ayurvedic oil massage.",
        "Swedana – Herbal steam therapy.",
        "Other specialized procedures selected by a qualified Ayurvedic practitioner."
      ]
    },
    {
      heading: "Our Approach at Dr. BRC Clinic",
      points: [
        "Understanding your health history and lifestyle.",
        "Assessing individual suitability before recommending therapies.",
        "Providing personalized guidance under professional supervision.",
        "Monitoring comfort and progress throughout the process."
      ]
    },
    {
      heading: "Important Considerations",
      paragraphs: [
        "Panchakarma is not suitable for everyone. Procedures should be selected and supervised by a qualified Ayurvedic practitioner. It should be considered a complementary wellness approach and must not replace prescribed medicines or necessary medical treatment."
      ]
    }
  ]
},

};

export default async function TherapyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const therapy = therapyDetails[slug];

  if (!therapy) notFound();

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#102D50] via-[#164C78] to-[#087F8C] px-6 py-16 text-white md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <Link
              href="/therapies"
              className="mb-8 inline-flex text-sm font-semibold text-cyan-200 hover:text-white"
            >
              ← Back to Therapies
            </Link>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              DR BRC CLINIC
            </p>

            <h1 className="mt-4 text-4xl font-bold md:text-6xl">
              {therapy.title}
            </h1>

            <h2 className="mt-4 text-xl font-semibold text-cyan-100 md:text-2xl">
              {therapy.subtitle}
            </h2>

            <p className="mt-6 leading-8 text-blue-100">
              {therapy.intro}
            </p>

            <Link
              href="/appointment"
              className="mt-8 inline-flex rounded-full bg-white px-7 py-3 font-bold text-[#102D50] transition hover:bg-cyan-100"
            >
              Book a Consultation →
            </Link>
          </div>

          <div className="relative h-72 overflow-hidden rounded-3xl border border-white/20 shadow-2xl md:h-[420px]">
            <Image
              src={therapy.image}
              alt={therapy.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          {therapy.sections.length > 0 ? (
            <div className="space-y-8 ">
              {therapy.sections.map((section, index) => (
                <article
                  key={section.heading}
                  className="rounded-3xl border border-slate-600 bg-white p-7 shadow-lg md:p-10 "
                >
                  <div className="mb-5 flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-blue-900 rounded-full bg-blue-50 font-bold text-blue-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="text-2xl font-bold text-[#102D50]">
                      {section.heading}
                    </h2>
                  </div>

                  {section.paragraphs?.map((paragraph, i) => (
                    <p
                      key={i}
                      className="mb-4 leading-8 text-slate-600 last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}

                {section.points &&
section.heading.toLowerCase().includes("frequently asked questions") ? (
                <FAQAccordion points={section.points} />
              ) : section.points && (
                // Keep your existing normal bullet list here
                <ul className="mt-5 space-y-4">
                  {section.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-slate-600">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-700">
                        ✓
                      </span>
                      <span className="leading-7">{point}</span>
                    </li>
                  ))}
                </ul>
              )}

                  {section.subsections?.map((subsection) => (
                    <div key={subsection.heading} className="mt-6 border-t border-slate-200 pt-5">
                      <h3 className="text-lg font-semibold text-[#102D50]">
                        {subsection.heading}
                      </h3>
                      {subsection.paragraphs?.map((paragraph, i) => (
                        <p key={i} className="mt-3 leading-7 text-slate-600">
                          {paragraph}
                        </p>
                      ))}
                      {subsection.subheading && (
                        <h4 className="mt-4 font-semibold text-slate-700">
                          {subsection.subheading}
                        </h4>
                      )}
                      {subsection.description && (
                        <p className="mt-2 leading-7 text-slate-600">
                          {subsection.description}
                        </p>
                      )}
                      {subsection.points && (
                        <ul className="mt-3 space-y-2">
                          {subsection.points.map((point, i) => (
                            <li key={i} className="flex gap-3 text-slate-600">
                              <span className="text-teal-700">✓</span>
                              <span className="leading-7">{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {subsection.subheading2 && (
                        <h4 className="mt-4 font-semibold text-slate-700">
                          {subsection.subheading2}
                        </h4>
                      )}
                      {subsection.description2 && (
                        <p className="mt-2 leading-7 text-slate-600">
                          {subsection.description2}
                        </p>
                      )}
                      {subsection.points2 && (
                        <ul className="mt-3 space-y-2">
                          {subsection.points2.map((point, i) => (
                            <li key={i} className="flex gap-3 text-slate-600">
                              <span className="text-teal-700">✓</span>
                              <span className="leading-7">{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {subsection.note && (
                        <p className="mt-4 text-sm leading-6 text-slate-500">
                          {subsection.note}
                        </p>
                      )}
                    </div>
                  ))}
                  {section.note && (
                    <p className="mt-5 text-sm leading-6 text-slate-500">
                      {section.note}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
              <h2 className="text-2xl font-bold text-[#102D50]">
                More Information Coming Soon
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                Detailed information about {therapy.title} will be available
                here soon. Contact our team to learn more.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-full bg-blue-700 px-7 py-3 font-semibold text-white hover:bg-blue-800"
              >
                Contact Our Team →
              </Link>
            </div>
          )}

         
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#102D50] max-w-7xl mx-auto rounded-xl px-6 py-16 mb-6 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Begin Your Wellness Journey
          </h2>
          <p className="mt-4 leading-7 text-blue-100">
            Connect with Dr. BRC Clinic to discuss your health concerns and
            explore suitable guidance.
          </p>
          <Link
            href="/services/1"
            className="mt-7 inline-flex rounded-full bg-white px-8 py-4 font-bold text-[#102D50] hover:bg-cyan-100"
          >
            Book Your Consultation →
          </Link>
        </div>
      </section>

       <div className="max-w-5xl mx-auto px-6 pb-4">
        {/* Disclaimer */}
          <p className="mt-10 text-center text-xs leading-6 text-slate-500">
            Information on this page is for general educational purposes.
            Individual suitability and care recommendations should be discussed
            with an appropriately qualified healthcare professional. These
            approaches are not a substitute for necessary medical care.
          </p>
       </div>
    </main>
  );
}
