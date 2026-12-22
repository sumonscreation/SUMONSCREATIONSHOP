import { Link } from "react-router";

import type { L } from "../data";
import { useShop } from "../store";
import { ctaSolid, Note, PageHeader } from "./common";

const l = (en: string, bn: string): L => ({ en, bn });
type Page = { title: L; intro: L; draft?: boolean; sections: [L, L][] };

export const PAGES = {
  about: {
    title: l("About Us", "আমাদের সম্পর্কে"),
    intro: l("A Narayanganj fashion store for the whole family.", "পুরো পরিবারের জন্য নারায়ণগঞ্জের ফ্যাশন স্টোর।"),
    sections: [
      [l("Who we are", "আমরা কারা"), l("Sumons Creation is a ready-made garments and fashion retailer at NC Tower, Narayanganj, serving men, women and children.", "সুমনস ক্রিয়েশন নারায়ণগঞ্জের এনসি টাওয়ারে অবস্থিত রেডিমেড পোশাকের দোকান।")],
      [l("What we value", "আমাদের মূল্যবোধ"), l("Carefully chosen products, honest presentation and service that puts the customer first.", "যত্নে বাছাই করা পণ্য, সৎ উপস্থাপনা এবং ক্রেতাকে অগ্রাধিকার দেওয়া সেবা।")],
      [l("Visit the store", "দোকানে আসুন"), l("Touch the fabric and try your size at NC Tower, Narayanganj, Bangladesh.", "এনসি টাওয়ার, নারায়ণগঞ্জে এসে কাপড় দেখুন ও সাইজ যাচাই করুন।")],
    ],
  },
  faq: {
    title: l("FAQ", "সাধারণ প্রশ্ন"),
    intro: l("Answers to common questions.", "সচরাচর জিজ্ঞাসার উত্তর।"),
    sections: [
      [l("Can I order online now?", "এখন কি অনলাইনে অর্ডার করা যায়?"), l("Not yet. This website is a preview; you can browse and build a bag, but no order is placed.", "এখনো নয়। ওয়েবসাইটটি প্রিভিউ পর্যায়ে; পণ্য দেখা ও ব্যাগে রাখা যায়, কিন্তু অর্ডার হয় না।")],
      [l("Which payment methods are planned?", "কোন কোন পেমেন্ট পদ্ধতি আসবে?"), l("Cash on Delivery and Nagad first, with bKash and SSLCommerz to follow.", "প্রথমে ক্যাশ অন ডেলিভারি ও নগদ, পরে বিকাশ ও এসএসএলকমার্জ।")],
      [l("Where is the store?", "দোকান কোথায়?"), l("NC Tower, Narayanganj, Bangladesh.", "এনসি টাওয়ার, নারায়ণগঞ্জ, বাংলাদেশ।")],
      [l("How do I choose a size?", "সাইজ কীভাবে বাছব?"), l("Each product lists its available sizes. Unavailable sizes are struck through. You can also try items in store.", "প্রতিটি পণ্যে প্রাপ্য সাইজ দেওয়া আছে। অনুপলব্ধ সাইজ কাটা দাগ দিয়ে দেখানো হয়।")],
    ],
  },
  privacy: {
    title: l("Privacy Policy", "গোপনীয়তা নীতি"),
    intro: l("How your information is treated.", "আপনার তথ্য কীভাবে ব্যবহৃত হয়।"),
    draft: true,
    sections: [
      [l("Current preview", "বর্তমান প্রিভিউ"), l("Your language, bag, coupon and wishlist are stored only in your browser. Details typed into forms are not sent or saved by the store.", "ভাষা, ব্যাগ, কুপন ও উইশলিস্ট শুধু আপনার ব্রাউজারে থাকে। ফর্মে লেখা তথ্য পাঠানো বা সংরক্ষণ করা হয় না।")],
      [l("When ordering launches", "অর্ডার চালু হলে"), l("We expect to collect your name, contact details and delivery address to fulfil orders, and to share only what couriers and payment providers need.", "অর্ডার সরবরাহের জন্য নাম, যোগাযোগ ও ঠিকানা নেওয়া হবে; কুরিয়ার ও পেমেন্ট সেবাকে শুধু প্রয়োজনীয় তথ্য দেওয়া হবে।")],
      [l("Your choices", "আপনার অধিকার"), l("You will be able to ask to view, correct or delete your information. Clearing browser data removes what this preview stores.", "আপনি তথ্য দেখতে, সংশোধন বা মুছতে অনুরোধ করতে পারবেন।")],
    ],
  },
  terms: {
    title: l("Terms & Conditions", "শর্তাবলি"),
    intro: l("Terms for using this website.", "ওয়েবসাইট ব্যবহারের শর্ত।"),
    draft: true,
    sections: [
      [l("Using the site", "সাইট ব্যবহার"), l("Use the site lawfully and do not attempt to disrupt it or access areas you are not permitted to.", "আইনসম্মতভাবে সাইট ব্যবহার করুন এবং বিঘ্ন ঘটানোর চেষ্টা করবেন না।")],
      [l("Products and prices", "পণ্য ও মূল্য"), l("Products and prices shown in this preview are samples. Colours may vary between screens and fabric.", "প্রিভিউতে দেখানো পণ্য ও মূল্য নমুনা। স্ক্রিনভেদে রঙ ভিন্ন হতে পারে।")],
      [l("Orders", "অর্ডার"), l("No contract of sale is formed through this preview.", "এই প্রিভিউয়ের মাধ্যমে কোনো বিক্রয়চুক্তি হয় না।")],
    ],
  },
  shipping: {
    title: l("Shipping Policy", "শিপিং নীতি"),
    intro: l("Delivery across Bangladesh.", "সারা বাংলাদেশে ডেলিভারি।"),
    draft: true,
    sections: [
      [l("Estimated charges", "আনুমানিক চার্জ"), l("Narayanganj ৳60, Dhaka ৳80, other districts ৳130. These are demo figures.", "নারায়ণগঞ্জ ৳৬০, ঢাকা ৳৮০, অন্যান্য জেলা ৳১৩০। এগুলো ডেমো হিসাব।")],
      [l("Delivery time", "ডেলিভারির সময়"), l("Proposed: 1–2 working days locally and 3–5 working days elsewhere.", "প্রস্তাবিত: স্থানীয়ভাবে ১–২ ও অন্যত্র ৩–৫ কর্মদিবস।")],
      [l("Couriers", "কুরিয়ার"), l("Pathao, Steadfast, RedX and eCourier are being considered.", "পাঠাও, স্টেডফাস্ট, রেডএক্স ও ই-কুরিয়ার বিবেচনাধীন।")],
    ],
  },
  returns: {
    title: l("Return & Refund Policy", "রিটার্ন ও রিফান্ড নীতি"),
    intro: l("If something is not right.", "কোনো সমস্যা হলে।"),
    draft: true,
    sections: [
      [l("Eligibility", "যোগ্যতা"), l("Proposed: unworn, unwashed items with tags, returned within 7 days of delivery.", "প্রস্তাবিত: ব্যবহার বা ধোয়া হয়নি এমন ট্যাগসহ পণ্য, ডেলিভারির ৭ দিনের মধ্যে।")],
      [l("Exchanges", "এক্সচেঞ্জ"), l("Size exchanges are subject to stock.", "সাইজ পরিবর্তন স্টক থাকা সাপেক্ষে।")],
      [l("Refunds", "রিফান্ড"), l("Proposed: refunds issued after the returned item is inspected, by the original payment route where possible.", "প্রস্তাবিত: পণ্য যাচাইয়ের পর সম্ভব হলে মূল পেমেন্ট মাধ্যমে ফেরত।")],
    ],
  },
} satisfies Record<string, Page>;

export function InfoPage({ page }: { page: keyof typeof PAGES }) {
  const { t, tx } = useShop();
  const data: Page = PAGES[page];
  return (
    <>
      <PageHeader title={tx(data.title)} intro={tx(data.intro)} />
      <div className="mx-auto max-w-2xl space-y-8 px-4 py-12">
        {data.draft && <Note>{t("Draft for review. Sumons Creation needs to confirm these terms before launch.", "পর্যালোচনার খসড়া। চালুর আগে সুমনস ক্রিয়েশনকে এই শর্তগুলো নিশ্চিত করতে হবে।")}</Note>}
        {data.sections.map(([heading, body]) =>
          page === "faq" ? (
            <details key={heading.en} className="border-b pb-4">
              <summary className="cursor-pointer font-display text-2xl font-semibold">{tx(heading)}</summary>
              <p className="mt-3 text-muted-foreground">{tx(body)}</p>
            </details>
          ) : (
            <section key={heading.en}>
              <h2 className="font-display text-2xl font-semibold">{tx(heading)}</h2>
              <p className="mt-2 text-muted-foreground">{tx(body)}</p>
            </section>
          ),
        )}
        <Link to="/contact" className={ctaSolid}>{t("Contact Us", "যোগাযোগ করুন")}</Link>
      </div>
    </>
  );
}
