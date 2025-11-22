"use client";

import emailjs from "@emailjs/browser";
import { toast } from "sonner";

const FormSection = () => {
  async function handleSubmit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();

    const formEl = (e.currentTarget as HTMLButtonElement).form;
    if (!formEl) return;

    const formData = new FormData(formEl);
    const values = Object.fromEntries(formData.entries());

    // Prepare the email payload
    const templateParams = {
      name: values.name,
      email: values.email,
      message: values.message || "Message is not given.",
      whatsapp: values.whatsapp || "Number is not given.",
      time: new Date().toLocaleString(), // Better readable format
    };

    // Send using EmailJS
    emailjs
      .send(
        process.env.NEXT_PUBLIC_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_TEMPLATE_ID as string,
        templateParams,
        {
          publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY as string,
        }
      )
      .then(
        (response) => {
          if (response.status === 200) {
            toast.success("Success! We’ll reach out to you.");
          } else {
            toast.error("Something went wrong. Please try again.");
          }
        },
        (error) => {
          console.error("EmailJS Error:", error);
          toast.error("❌ Failed to send your request. Try again later.");
        }
      );

    formEl.reset();
  }

  return (
    <form className="space-y-4">
      {/* Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="name"
          required
          placeholder="Full Name *"
          className="px-4 py-3 rounded-md border border-border dark:border-border 
                             bg-white-shed dark:bg-dark-shed text-gray-800 dark:text-gray-200 outline-none"
        />

        <input
          name="email"
          required
          type="email"
          placeholder="Email Address *"
          className="px-4 py-3 rounded-md border border-border dark:border-border 
                             bg-white-shed dark:bg-dark-shed text-gray-800 dark:text-gray-200 outline-none"
        />
      </div>

      {/* WhatsApp Number */}
      <input
        name="whatsapp"
        required
        placeholder="WhatsApp Number *"
        className="px-4 py-3 rounded-md border border-border dark:border-border 
                           bg-white-shed dark:bg-dark-shed text-gray-800 dark:text-gray-200 outline-none w-full"
      />

      {/* Project Details */}
      <textarea
        name="message"
        required
        rows={5}
        placeholder="Project Details *"
        className="px-4 py-3 rounded-md border border-border dark:border-border 
                           bg-white-shed dark:bg-dark-shed text-gray-800 dark:text-gray-200 outline-none w-full"
      />

      {/* Submit Button */}
      <button
        type="submit"
        onClick={handleSubmit}
        className="w-full py-3 rounded-full font-semibold text-black bg-primary hover:opacity-90 cursor-pointer transition-all duration-300"
      >
        SEND MESSAGE
      </button>
    </form>
  );
};

export default FormSection;
