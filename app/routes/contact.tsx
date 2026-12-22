import { MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";

import { SocialIcons } from "@/shop/components/chrome";
import { ctaOutline, ctaSolid, Field, isEmail, isMobile, Note, PageHeader, TextArea, wrap } from "@/shop/components/common";
import { useShop } from "@/shop/store";

export default function Contact() {
  const { t } = useShop();
  const [form, setForm] = useState({ name: "", reach: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const errors = {
    name: form.name.trim().length < 2 ? t("Enter your name.", "আপনার নাম লিখুন।") : "",
    reach: !isMobile(form.reach) && !isEmail(form.reach) ? t("Enter a valid mobile number or email.", "সঠিক মোবাইল নম্বর বা ইমেইল দিন।") : "",
    message: form.message.trim().length < 5 ? t("Write a short message.", "সংক্ষিপ্ত বার্তা লিখুন।") : "",
  };
  const ok = !Object.values(errors).some(Boolean);
  const bind = (key: keyof typeof form) => ({
    value: form[key],
    error: submitted ? errors[key] : undefined,
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }),
  });
  return (
    <>
      <PageHeader title={t("Contact Us", "যোগাযোগ")} intro={t("Visit the store, or prepare a message below.", "দোকানে আসুন, অথবা নিচে বার্তা লিখুন।")} />
      <div className={`${wrap} grid gap-12 py-12 lg:grid-cols-2`}>
        <div className="space-y-6">
          <MapPin className="size-7 text-gold" />
          <address className="font-display text-3xl not-italic">{t("NC Tower, Narayanganj, Bangladesh", "এনসি টাওয়ার, নারায়ণগঞ্জ, বাংলাদেশ")}</address>
          <a href="https://www.google.com/maps/search/?api=1&query=NC+Tower+Narayanganj" target="_blank" rel="noreferrer" className={ctaOutline}>{t("Find on map", "ম্যাপে দেখুন")}</a>
          <SocialIcons />
        </div>
        <form onSubmit={(e: FormEvent) => { e.preventDefault(); setSubmitted(true); }} noValidate className="space-y-4">
          <Field label={t("Your name", "আপনার নাম")} {...bind("name")} />
          <Field label={t("Mobile or email", "মোবাইল বা ইমেইল")} {...bind("reach")} />
          <TextArea label={t("Message", "বার্তা")} {...bind("message")} />
          <button className={`${ctaSolid} w-full`}>{t("Send message", "বার্তা পাঠান")}</button>
          {submitted && ok && <div role="status"><Note>{t("Messaging isn't connected yet, so this was not sent. Please visit us in store for now.", "বার্তা সেবা এখনো যুক্ত হয়নি, তাই এটি পাঠানো হয়নি। আপাতত দোকানে আসুন।")}</Note></div>}
        </form>
      </div>
    </>
  );
}
