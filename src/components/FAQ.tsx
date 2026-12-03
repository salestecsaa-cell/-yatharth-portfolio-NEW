import "./styles/FAQ.css";

// Keep in sync with the FAQPage JSON-LD in index.html.
const faqs = [
  {
    "q": "Who is Yatharth Sharma?",
    "a": "Yatharth Sharma is a Performance AI Video Editor and Adobe Certified Expert based in Indore, India. He is a Top Rated Plus freelancer on Upwork (top 3% of talent) with a 100% Job Success Score, 5.0 rating from 47 reviews, and 9+ years of experience with 200+ brands across 30+ industries."
  },
  {
    "q": "Which AI video ad formats does Yatharth Sharma create?",
    "a": "He creates AI video ads, AI UGC ads, AI cartoon ads, AI Pixar-style ads, AI claymation ads, AI podcast ads, AI cartoon videos, AI song ads and AI drama ads, plus short-form video, short ads, UGC ads and direct response video ads for DTC and e-commerce brands."
  },
  {
    "q": "Does he make AI cartoon ads, AI song ads and AI drama ads?",
    "a": "Yes, and these are the formats he focuses on most right now. His video portfolio has 16 AI cartoon ads, 15 AI song ads and 16 AI drama ads you can play. Lengths range from short cuts of about 20 seconds up to longer story and music episodes of several minutes."
  },
  {
    "q": "What are AI Pixar-style ads and AI claymation ads?",
    "a": "AI Pixar-style ads have the warm, expressive look of a 3D animated film, and AI claymation ads look like handmade stop-motion clay animation. Both are made with AI tools, scripted, voiced and edited into ads. They are original styles and are not affiliated with Pixar."
  },
  {
    "q": "Do his AI UGC ads look realistic?",
    "a": "Yes. He specializes in AI UGC ads that look realistic, with believable AI creators, natural voices and phone-shot framing that blend into the feed. The portfolio has 12 AI UGC ads, and 21 more ads edited from real creator footage."
  },
  {
    "q": "How fast does he deliver compared with other editors?",
    "a": "For AI cartoon, Pixar-style, claymation, song and drama ads, Yatharth typically delivers about 2x faster than the average editor. These are his main focus right now, and he uses automated workflows to produce more ad variations in less time."
  },
  {
    "q": "Which tools and workflow does he use?",
    "a": "He connects Claude to Higgsfield through MCP and runs automated workflows for scripting, generation, variations and exports. Other tools include Veo, Kling, HeyGen, Sora, Google Omni, ElevenLabs and Nano Banana for AI, and Adobe Premiere Pro, After Effects, CapCut and Photoshop for editing and design."
  },
  {
    "q": "Which brands and countries does he work with?",
    "a": "He works with DTC, e-commerce, SaaS and app brands and marketing agencies, mainly in the United States, United Kingdom, Australia and Canada, from Indore, India."
  },
  {
    "q": "How much do his AI video ads cost?",
    "a": "His rate on Upwork is $25 per hour. The total depends on how many videos and variations you need and on the format. The guide 'How Much Do AI UGC Ads Cost in 2026?' on this site compares AI tools, freelancers and agencies."
  },
  {
    "q": "How do I hire Yatharth Sharma?",
    "a": "Send a brief on Upwork, by email at yatharth114@gmail.com or on WhatsApp, and you will get a quote and timeline based on the number of videos and variations you need. He is also open to paid test tasks."
  }
];

const serviceLinks = [["ai-video-ads", "AI Video Ads"], ["ai-ugc-ads", "AI UGC Ads"], ["ai-cartoon-ads", "AI Cartoon Ads"], ["ai-pixar-style-ads", "AI Pixar-Style Ads"], ["ai-claymation-ads", "AI Claymation Ads"], ["ai-podcast-ads", "AI Podcast Ads"], ["ai-cartoon-videos", "AI Cartoon Videos"], ["ai-song-ads", "AI Song Ads"], ["ai-drama-ads", "AI Drama Ads"], ["short-form-video-ads", "Short-Form Video and Short Ads"], ["ugc-ads", "UGC Ads Editing"], ["performance-video-ads", "Direct Response AI Video Ads"]];

const FAQ = () => {
  return (
    <div className="faq-section" id="faq">
      <div className="faq-container section-container">
        <h2>
          FREQUENTLY ASKED <span>QUESTIONS</span>
        </h2>
        {faqs.map((f) => (
          <details key={f.q} className="faq-item">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <p className="faq-links">
          <a href="/services/">All services</a>
          {serviceLinks.map(([slug, label]) => (
            <a key={slug} href={`/services/${slug}/`}>
              {label}
            </a>
          ))}
        </p>
      </div>
    </div>
  );
};

export default FAQ;
