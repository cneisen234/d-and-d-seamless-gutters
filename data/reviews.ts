import type { Review } from "@/lib/review";

// The reviews on their Home page, from Google, as each person wrote them. The first one stands large.
const REVIEWS: Review[] = [
  {
    name: "Gary Avery",
    words:
      "Kevin, Jason and Chuck did a great job on my gutters. Professional, worked as a great team and fast with no mess left behind. What a great experience and price. Was going to do it myself but glad I had them do it. I would recommend D&D to anyone having work done that they offer.",
  },
  {
    name: "Ralph Stepaniak",
    words: "The two men that did the installation were quick and courteous. The eventual bill came in $120 less than quoted due to the use of less material than originally quoted.",
  },
  {
    name: "Ed skarbek",
    words: "Guys showed up early explained everything and did a great job couldn’t be happier. There is a reason you see there completed signs all over. Keep up the good work. Thanks again Kevin.",
  },
  { name: "Karen Peterson", words: "Price of gutters was good. Job completed on time as promised. Clean up excellent! Kevin and summer helper were friendly and knowledgeable. Highly recommend!" },
  {
    name: "Debbie Ballor",
    words:
      "We had a very positive experience with D&D Seamless Gutters! The guys were very nice! They answered my questions and did an excellent job! I would highly recommended this company! Thank You!!",
  },
  { name: "Allyn Ritthaler", words: "Chuck and his coworker did an awesome job and we're very quick. I highly recommend D&D for gutter work." },
  { name: "Sandy Stallard", words: "The work was completed quickly and professionally. The company was friendly and easy to work with," },
  { name: "Robert Young", words: "Great to work with. Responsive and very professional." },
  { name: "RogerSnell", words: "Great price great work!" },
];

/** The ones only their Snow Bars page and their town pages have. */
const LONGER: Review[] = [
  {
    name: "Damian Knepp",
    words:
      "Can’t recommend D and D enough! Gutters look great, seamless and no leaks! Matched color to my fascia perfectly. They were thorough and efficient. Start to finish was easy. Most importantly: Price was fair and their estimate matched my final bill. Installers showed up the day we agreed upon, and they were even a few minutes early. Checked fascia boards to ensure a lasting install. Respected my property and cleaned up every scrap from their work. Special shoutout to Chuck, he made sure everything was top notch for me!",
  },
  {
    name: "Kip Burke",
    words:
      "This was our 2nd seamless gutter project by D& D Renovations. First was the house and now the barn. All went as expected. The experience with the house showed us how well we value handling the water to keep it away from our foundation. Not having to walk through dripping doorways is really nice. Job was neat and we found a good value for the money.",
  },
  {
    name: "Colleen Jones",
    words:
      "I thouroughly research anything before I spend our money on it and this research was easy with all the great reviews. After meeting Taylor (woman that came and after a very knowledgable conversation gave us estimate)I knew it was the best. We also loved the fact that they were a family with our kind of values. After Jason and Kevin’s quick and quality install (which could not have been easy as our house has “unique” shape and wierd turns by previous owner) we were so glad we picked D&D!! Now we just wait for a good rain and see if we still have waterfalls on our porch. I doubt we will. They look really perfect and fyi we went for white and another important fact is the price was great!",
  },
];

const ON = { home: REVIEWS, about: REVIEWS, snowBars: [...LONGER, ...REVIEWS], towns: [...LONGER, ...REVIEWS] };

/** What Google says of them all together. */
export const RATING = { says: "EXCELLENT", count: 212, href: "https://share.google/42pVpBtlF0wWJnpx5" };

/** Where the reviews come in: a list written here, or read from Pilot Light or another service. Only approved ones. */
export const reviewsNow = async (page: keyof typeof ON): Promise<Review[]> => ON[page];
