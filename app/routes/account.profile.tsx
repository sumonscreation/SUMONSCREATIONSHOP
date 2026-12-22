import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AccountShell } from "@/shop/components/account";
import { ctaSolid, Field, isEmail, isMobile } from "@/shop/components/common";
import { useShop } from "@/shop/store";

export default function Profile() {
  const { t } = useShop();
  const [form, setForm] = useState({ name: "", mobile: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const errors = {
    name: form.name.trim().length < 2 ? t("Enter your name.", "আপনার নাম লিখুন।") : "",
    mobile: !isMobile(form.mobile) ? t("Enter a valid 11-digit mobile number.", "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।") : "",
    email: form.email && !isEmail(form.email) ? t("Check the email address.", "ইমেইল ঠিকানা যাচাই করুন।") : "",
  };
  const bind = (key: keyof typeof form) => ({
    value: form[key],
    error: submitted ? errors[key] : undefined,
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }),
  });
  function submit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (!Object.values(errors).some(Boolean)) toast.info(t("Looks good. Profiles aren't saved until accounts launch.", "তথ্য ঠিক আছে। অ্যাকাউন্ট চালু না হওয়া পর্যন্ত সংরক্ষণ হবে না।"));
  }
  return (
    <AccountShell title={t("Customer Profile", "গ্রাহক প্রোফাইল")}>
      <form onSubmit={submit} noValidate className="max-w-md space-y-4">
        <Field label={t("Full Name", "পুরো নাম")} {...bind("name")} />
        <Field label={t("Mobile Number", "মোবাইল নম্বর")} type="tel" {...bind("mobile")} />
        <Field label={t("Email (optional)", "ইমেইল (ঐচ্ছিক)")} type="email" {...bind("email")} />
        <button className={ctaSolid}>{t("Check details", "তথ্য যাচাই করুন")}</button>
      </form>
    </AccountShell>
  );
}
