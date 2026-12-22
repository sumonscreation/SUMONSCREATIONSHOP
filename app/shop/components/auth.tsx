import { useState, type FormEvent } from "react";
import { Link } from "react-router";

import { useShop } from "../store";
import { ctaOutline, ctaSolid, Field, isEmail, isMobile, Note } from "./common";

export function AuthForm({ mode }: { mode: "login" | "register" | "forgot" }) {
  const { t } = useShop();
  const [values, setValues] = useState({ name: "", identity: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const bind = (key: keyof typeof values) => ({
    value: values[key],
    error: errors[key],
    onChange: (e: { target: { value: string } }) => {
      setValues({ ...values, [key]: e.target.value });
      setSent(false);
    },
  });

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (mode === "register" && values.name.trim().length < 2) next.name = t("Enter your name.", "আপনার নাম লিখুন।");
    if (!isMobile(values.identity) && !isEmail(values.identity)) next.identity = t("Enter a valid mobile number or email.", "সঠিক মোবাইল নম্বর বা ইমেইল দিন।");
    if (mode !== "forgot" && values.password.length < 8) next.password = t("Use at least 8 characters.", "কমপক্ষে ৮টি অক্ষর দিন।");
    if (mode === "register" && values.confirm !== values.password) next.confirm = t("Passwords don't match.", "পাসওয়ার্ড মিলছে না।");
    setErrors(next);
    setSent(!Object.keys(next).length);
  }

  const title = { login: t("Welcome back", "আবার স্বাগতম"), register: t("Create account", "অ্যাকাউন্ট খুলুন"), forgot: t("Forgot password", "পাসওয়ার্ড ভুলে গেছেন") }[mode];
  const action = { login: t("Sign In", "সাইন ইন"), register: t("Register", "নিবন্ধন"), forgot: t("Send reset link", "রিসেট লিংক পাঠান") }[mode];

  return (
    <div className="mx-auto w-full max-w-md space-y-6 px-4 py-16">
      <h1 className="text-center font-display text-4xl font-semibold">{title}</h1>
      <form onSubmit={submit} noValidate className="space-y-4">
        {mode === "register" && <Field label={t("Full Name", "পুরো নাম")} autoComplete="name" {...bind("name")} />}
        <Field label={t("Mobile number or email", "মোবাইল নম্বর বা ইমেইল")} autoComplete="username" {...bind("identity")} />
        {mode !== "forgot" && <Field label={t("Password", "পাসওয়ার্ড")} type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} {...bind("password")} />}
        {mode === "register" && <Field label={t("Confirm password", "পাসওয়ার্ড নিশ্চিত করুন")} type="password" autoComplete="new-password" {...bind("confirm")} />}
        <button className={`${ctaSolid} w-full`}>{action}</button>
      </form>
      {sent && <div role="status"><Note>{t("Customer accounts aren't active yet, so nothing was sent or saved.", "গ্রাহক অ্যাকাউন্ট এখনো চালু হয়নি, তাই কিছু পাঠানো বা সংরক্ষণ করা হয়নি।")}</Note></div>}
      <div className="flex flex-wrap justify-between gap-2 text-sm underline underline-offset-4">
        {mode !== "login" && <Link to="/customer-login">{t("Back to sign in", "সাইন ইনে ফিরুন")}</Link>}
        {mode === "login" && <Link to="/forgot-password">{t("Forgot password?", "পাসওয়ার্ড ভুলে গেছেন?")}</Link>}
        {mode === "login" && <Link to="/register">{t("Create account", "অ্যাকাউন্ট খুলুন")}</Link>}
      </div>
      <Link to="/account" className={`${ctaOutline} w-full`}>{t("Preview demo dashboard", "ডেমো ড্যাশবোর্ড দেখুন")}</Link>
    </div>
  );
}
