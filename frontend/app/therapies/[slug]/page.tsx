    
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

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
    "The DIP Diet, introduced by Dr. Biswaroop Roy Chowdhury, is a dietary approach that focuses on fresh, natural and minimally processed foods. It emphasizes seasonal fruits, raw vegetables, salads, nuts, seeds and simple homemade vegetarian meals.",
  sections: [
    {
      heading: "What Is the DIP Diet?",
      paragraphs: [
        "The primary idea behind the DIP Diet is to make nutritious eating a simple and consistent part of daily life.",
        "The approach encourages mindful eating, appropriate meal portions and healthier food choices.",
      ],
    },
    {
      heading: "Why Is Balanced Nutrition Important?",
      paragraphs: [
        "Our bodies require carbohydrates, proteins, healthy fats, vitamins, minerals and fibre to function properly.",
        "A balanced eating pattern supports energy levels, digestion, immunity, muscle maintenance and overall well-being. Choosing a variety of whole foods can improve overall dietary quality.",
      ],
    },
    {
      heading: "Step-by-Step DIP Diet Chart",
      paragraphs: [
        "The DIP Diet follows a structured meal pattern that gives importance to fruits and vegetables before the main meal. The following schedule describes the Dr. BRC approach.",
      ],
      points: [
        "Breakfast (7:00 AM – 9:00 AM): Plate 1 – Include 3–5 varieties of seasonal fruits. Suggested quantity: body weight in kg × 10 grams. Example: 50 kg × 10 = approximately 500 grams.",
        "Breakfast Plate 2: Choose a simple homemade meal such as vegetable poha, daliya, upma or other homemade millet recipes.",
        "Lunch (1:00 PM – 2:00 PM): Plate 1 – Include 3–5 varieties of seasonal raw vegetables. Suggested quantity: body weight in kg × 5 grams. Example: 50 kg × 5 = approximately 250 grams.",
        "Lunch Plate 2: Choose a simple homemade vegetarian meal such as dal and rice, chapati with vegetables, vegetable khichdi, dhokla or daliya.",
        "Dinner (preferably before sunset): Include 3–5 varieties of seasonal fruits and vegetables. The approach describes approximately 10 grams per kg of body weight without a regular dinner, or 5 grams per kg when having dinner.",
        "Dinner Plate 2: Homemade vegetable soup may be included. The described approach suggests eating it immediately after Plate 1, without a gap.",
      ],
    },
    {
      heading: "Why Does the DIP Diet Emphasize Fruits and Vegetables?",
      points: [
        "Rich in Essential Nutrients: Fresh produce provides vitamins, minerals, antioxidants and beneficial plant compounds.",
        "Supports Digestive Health: Dietary fibre supports regular bowel movements and digestive health.",
        "Helps With Portion Awareness: Fibre-rich foods may promote fullness and help with overall food intake.",
        "Supports Cardiovascular Health: Some vegetables contain natural dietary nitrates that are involved in blood vessel function.",
        "Adds Variety: Different seasonal fruits and vegetables provide a wider range of nutrients.",
      ],
    },
    {
      heading: "How to Begin Following the DIP Diet",
      points: [
        "Start your morning with a variety of seasonal fruits such as apple, papaya, banana, orange, guava, watermelon and seasonal berries.",
        "Include raw vegetables before main meals, such as cucumber, carrot, tomato, beetroot, radish and seasonal leafy vegetables. Wash vegetables properly.",
        "Prefer simple homemade vegetarian meals such as dal, rice, chapati, seasonal vegetables, khichdi and millet-based dishes.",
        "Maintain a consistent meal schedule and consider an early dinner where suitable for your routine and nutritional needs.",
      ],
    },
    {
      heading: "Healthy Snack Options",
      points: [
        "Almonds and walnuts.",
        "Pumpkin and sunflower seeds.",
        "Fresh seasonal fruits.",
        "Sprouts.",
        "Raisins and other dry fruits.",
        "Coconut.",
        "Boiled chickpeas.",
        "Roasted peas and beans.",
      ],
    },
    {
      heading: "Potential Benefits of a Fruit- and Vegetable-Rich Diet",
      points: [
        "Better digestive health through dietary fibre.",
        "Support for healthy weight management through fullness and balanced food choices.",
        "Improved nutrient intake from a variety of plant foods.",
        "Support for a heart-healthy dietary pattern.",
        "Energy support through balanced meals.",
        "Overall wellness alongside physical activity and adequate sleep.",
      ],
    },
    {
      heading: "Foods the DIP Diet Recommends Limiting or Avoiding",
      paragraphs: [
        "The Dr. BRC approach describes certain foods as VIP Foods and discourages their consumption.",
      ],
      points: [
        "Meat and animal-based foods.",
        "Milk and dairy products.",
        "Packaged and highly processed snacks.",
        "Foods containing excessive added sugar.",
        "Sugary beverages and soft drinks.",
        "Alcoholic beverages.",
      ],
    },
    {
      heading: "Conclusion: Make Healthy Eating Part of Your Daily Routine",
      paragraphs: [
        "The DIP Diet presents a structured approach to everyday eating, emphasizing seasonal fruits, fresh vegetables, salads and simple homemade meals.",
        "At Dr. BRC Clinic, we believe informed food choices and consistent healthy habits are important parts of maintaining overall wellness.",
      ],
    },
    {
      heading: "Frequently Asked Questions",
      points: [
        "Who introduced the DIP Diet? It was introduced by Dr. Biswaroop Roy Chowdhury.",
        "What foods are included? Seasonal fruits, raw vegetables, salads, nuts, seeds, sprouts, homemade vegetable soups and simple vegetarian meals.",
        "What foods are discouraged? The Dr. BRC approach discourages meat, dairy products, packaged foods, sugary beverages and alcohol.",
        "Can it help with weight management? A diet rich in fruits, vegetables and fibre may support weight management. Results vary from person to person.",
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
      heading: "The Role of Diet and Lifestyle",
      paragraphs: [
        "The GRAD approach is described alongside the DIP Diet, which emphasizes fresh fruits, vegetables and simple homemade meals.",
        "Dietary changes should be planned according to individual nutritional requirements, medical history and professional advice.",
      ],
    },
    {
      heading: "Important Medical Considerations",
      points: [
        "GRAD Therapy should not be considered a proven treatment or cure for kidney failure, liver disease, cancer, diabetes or other serious conditions.",
        "It should not replace prescribed medicines, dialysis, surgery or other medically indicated treatment.",
        "Head-down positioning and hot water immersion may carry risks for some people and require assessment by a qualified healthcare professional.",
        "Do not begin these procedures without discussing your medical history and current treatment with your healthcare professional.",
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

"lower-leg-hot-water": {
  title: "Lower Leg Hot Water Immersion Therapy",
  subtitle: "A Simple Guide to Relaxation and Wellness",
  image: "/assets/grad.jpeg",
  intro:
    "Lower Leg Hot Water Immersion Therapy is a wellness practice that involves immersing the lower legs in comfortably warm water, generally up to the knees.",
  sections: [
    {
      heading: "What Is Lower Leg Hot Water Immersion Therapy?",
      paragraphs: [
        "During the session, the legs are gently placed in water maintained at approximately 40°C to 42°C, covering the area up to the knees.",
        "The warmth helps relax the muscles and provides a soothing experience. This practice is intended to support lower-body comfort, relaxation and flexibility.",
      ],
    },
    {
      heading: "How Is the Therapy Performed?",
      points: [
        "Prepare the Warm Water: Fill a suitable bucket or tub with warm water at approximately 40°C to 42°C, deep enough to cover the lower legs up to the knees.",
        "Get Comfortable: Sit comfortably on a chair with proper back support.",
        "Gently Immerse the Legs: Slowly place both legs into the warm water.",
        "Maintain the Temperature: Check the water temperature throughout the session to ensure it remains comfortable.",
        "Relax and Hydrate: Deep breathing and relaxation may be encouraged. Maintain appropriate hydration.",
        "Complete the Session: Carefully remove the legs, gently pat them dry and allow a short period of rest.",
        "Gentle Exercises: Under professional guidance, ankle rotations, calf raises and gentle stretching may be included.",
      ],
    },
    {
      heading: "Key Benefits for Comfort and Relaxation",
      points: [
        "Pain and Muscle Comfort: Warm water may help relax muscles and ease feelings of soreness and stiffness.",
        "Supports Local Circulation: Warmth can temporarily increase blood flow near the skin in the immersed areas.",
        "Muscle Recovery: Relaxation may help with post-activity muscle discomfort.",
        "Lower-Leg Comfort: Warm water may provide temporary comfort, while gentle movement supports mobility.",
        "Relaxation and Stress Relief: A warm-water session can help release physical tension and encourage relaxation.",
        "Skin Comfort: Comfortable warm water can provide a soothing experience.",
        "Emotional Relaxation: Calm breathing alongside warmth may encourage a feeling of comfort.",
        "Sleep Routine: Relaxation before bedtime may support a calming evening routine.",
      ],
    },
    {
      heading: "Make Relaxation Part of Your Wellness Routine",
      paragraphs: [
        "Lower Leg Hot Water Immersion Therapy offers a simple way to enjoy the soothing effects of warm water. When combined with gentle movement, relaxation and appropriate hydration, it may become a pleasant part of a wellness routine.",
        "At Dr. BRC Clinic, we focus on natural wellness practices that encourage relaxation, comfort and a balanced lifestyle.",
      ],
    },
    {
      heading: "Important Safety Information",
      paragraphs: [
        "Warm water immersion is not suitable for everyone. People with reduced sensation, circulation problems, open wounds or certain medical conditions should seek professional advice before trying it. Avoid water that feels too hot and stop if you experience discomfort, dizziness or skin irritation.",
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
            <div className="space-y-8">
              {therapy.sections.map((section, index) => (
                <article
                  key={section.heading}
                  className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm md:p-10"
                >
                  <div className="mb-5 flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-700">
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

                  {section.points && (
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
            href="/appointment"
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
