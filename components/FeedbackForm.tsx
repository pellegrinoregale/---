"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initial: FormState = { name: "", phone: "", message: "" };

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim().replace(/\s/g, "");
  const message = values.message.trim();

  if (!name) {
    errors.name = "Укажите имя";
  } else if (name.length < 2) {
    errors.name = "Слишком короткое имя";
  }

  if (!phone) {
    errors.phone = "Укажите телефон";
  } else if (!/^\+?[0-9()\-]{10,}$/.test(phone)) {
    errors.phone = "Проверьте формат телефона";
  }

  if (!message) {
    errors.message = "Напишите сообщение";
  } else if (message.length < 10) {
    errors.message = "Сообщение не короче 10 символов";
  }

  return errors;
}

export default function FeedbackForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(false);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    console.log("Эхо-Чернушки — обращение:", {
      name: values.name.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
      sentAt: new Date().toISOString(),
    });

    setValues(initial);
    setErrors({});
    setSent(true);
  }

  const inputClass =
    "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-900 shadow-sm transition-shadow placeholder:text-stone-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl space-y-5 rounded-2xl bg-white p-6 shadow-card md:p-8"
      noValidate
    >
      <div>
        <label htmlFor="fb-name" className="mb-1.5 block text-sm font-medium text-stone-700">
          Имя
        </label>
        <input
          id="fb-name"
          name="name"
          autoComplete="name"
          className={inputClass}
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          placeholder="Как к вам обращаться"
        />
        {errors.name && (
          <p className="mt-1.5 text-sm text-red-600" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="fb-phone" className="mb-1.5 block text-sm font-medium text-stone-700">
          Телефон
        </label>
        <input
          id="fb-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={inputClass}
          value={values.phone}
          onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
          placeholder="+7 (___) ___-__-__"
        />
        {errors.phone && (
          <p className="mt-1.5 text-sm text-red-600" role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="fb-message" className="mb-1.5 block text-sm font-medium text-stone-700">
          Сообщение
        </label>
        <textarea
          id="fb-message"
          name="message"
          rows={4}
          className={`${inputClass} resize-y min-h-[120px]`}
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          placeholder="Опишите вопрос или предложение"
        />
        {errors.message && (
          <p className="mt-1.5 text-sm text-red-600" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary/90 hover:shadow-lg active:scale-[0.99]"
      >
        Отправить обращение
      </button>

      {sent && (
        <p className="text-center text-sm font-medium text-primary" role="status">
          Спасибо! Обращение записано (проверьте консоль разработчика).
        </p>
      )}
    </form>
  );
}
