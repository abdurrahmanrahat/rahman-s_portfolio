"use client";

import MYForm from "@/components/Forms/MYForm";
import MYInput from "@/components/Forms/MYInput";
import MYTextArea from "@/components/Forms/MYTextArea";
import emailjs from "@emailjs/browser";
import { Loader } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import z from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .min(3, "Full Name must be at least 3 characters")
    .max(50, "Full Name is too long"),

  email: z.string().email("Invalid email format"),

  whatsapp: z
    .string()
    .min(8, "WhatsApp number is too short")
    .max(20, "WhatsApp number is too long"),

  message: z.string().min(8, "Project details must be at least 8 characters"),
});

export type TContactForm = z.infer<typeof contactSchema>;

const contactDefaultValues: TContactForm = {
  name: "",
  email: "",
  whatsapp: "",
  message: "",
};

const FormSection = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleContact = async (values: TContactForm) => {
    setIsLoading(true);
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

    setIsLoading(false);
  };

  return (
    <MYForm
      onSubmit={handleContact}
      schema={contactSchema}
      defaultValues={contactDefaultValues}
    >
      <div className="flex flex-col gap-6">
        {/* Fields */}
        <div className="w-full grid grid-cols-1 gap-4">
          {/* Name Field */}
          <div className="grid gap-1">
            <label
              htmlFor="name"
              className="text-sm 2xl:text-base font-medium text-gray-700 dark:text-gray-300"
            >
              Full Name <span className="text-red-500 font-medium">*</span>
            </label>
            <MYInput name="name" placeholder="" />
          </div>

          {/* Email Field */}
          <div className="grid gap-1">
            <label
              htmlFor="email"
              className="text-sm 2xl:text-base font-medium text-gray-700 dark:text-gray-300"
            >
              Email Address <span className="text-red-500 font-medium">*</span>
            </label>
            <MYInput name="email" type="email" placeholder="" />
          </div>

          {/* whatsapp Field */}
          <div className="grid gap-1">
            <label
              htmlFor="whatsapp"
              className="text-sm 2xl:text-base font-medium text-gray-700 dark:text-gray-300"
            >
              WhatsApp Number{" "}
              <span className="text-red-500 font-medium">*</span>
            </label>
            <MYInput name="whatsapp" placeholder="" />
          </div>

          {/* Name Field */}
          <div className="grid gap-1">
            <label
              htmlFor="name"
              className="text-sm 2xl:text-base font-medium text-gray-700 dark:text-gray-300"
            >
              Project Details{" "}
              <span className="text-red-500 font-medium">*</span>
            </label>
            <MYTextArea
              name="message"
              placeholder="Enter your project details..."
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-2 w-full">
          <button
            type="submit"
            disabled={isLoading}
            className="h-11 2xl:h-12 cursor-pointer w-full bg-primary text-dark hover:bg-primary/90 transition-all duration-300 font-medium rounded-full"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader className="h-4 w-4 animate-spin animation-duration-[1.4s]" />{" "}
                <span>Sending...</span>
              </span>
            ) : (
              "Send Message"
            )}
          </button>
        </div>
      </div>
    </MYForm>
  );
};

export default FormSection;
