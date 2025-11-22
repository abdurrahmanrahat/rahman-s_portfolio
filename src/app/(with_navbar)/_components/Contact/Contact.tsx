import Container from "@/components/shared/UI/Container";
import { Github, Instagram } from "lucide-react";
import Image from "next/image";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa6";
import FormSection from "./FormSection";

export default function Contact() {
  return (
    <section className="py-16">
      <Container>
        <div
          className="w-full max-w-5xl mx-auto rounded-xl md:p-12 shadow-lg 
                      bg-white-shed dark:bg-dark-shed border border-border dark:border-border"
        >
          <div className="grid grid-cols-12 gap-10">
            {/* LEFT SIDE */}
            <div className="col-span-12 md:col-span-5">
              <div className="relative w-full max-w-sm h-[300px] rounded-md overflow-hidden">
                <Image
                  src="/images/rahat/rahman.jpg"
                  alt="Abdur Rahman Rahat"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="mt-5 space-y-2">
                <div className="">
                  <p className="text-xs uppercase text-gray-500">
                    Write an email
                  </p>
                  <p className="font-semibold text-lg text-gray-800 dark:text-gray-200">
                    abdurrahmanrahat47@gmail.com
                  </p>
                </div>

                <div className="">
                  <p className="text-xs uppercase text-gray-500">
                    WhatsApp Number
                  </p>
                  <p className="font-semibold text-lg text-gray-800 dark:text-gray-200">
                    +880 1820 897892
                  </p>
                </div>

                <div className="">
                  <p className="text-xs uppercase text-gray-500">Location</p>
                  <p className="font-semibold text-lg text-gray-800 dark:text-gray-200">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-5">
                <a
                  href="https://www.linkedin.com/in/abdurrahmanrahat47"
                  target="_blank"
                  className="p-2.5 rounded-full border border-gray-300 dark:border-border text-dark dark:text-white hover:bg-[#0077B5] hover:border-[#0077B5] transition-all duration-300"
                >
                  <FaLinkedinIn className="w-4 h-4 md:w-5 md:h-5" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=100055821192382"
                  target="_blank"
                  className="p-2.5 rounded-full border border-gray-300 dark:border-border text-dark dark:text-white hover:bg-[#3B5998] hover:border-[#3B5998] transition-all duration-300"
                >
                  <FaFacebookF className="w-4 h-4 md:w-5 md:h-5" />
                </a>
                <a
                  href="https://github.com/abdurrahmanrahat"
                  target="_blank"
                  className="p-2.5 rounded-full border border-gray-300 dark:border-border text-dark dark:text-white hover:bg-[#1F2328] hover:border-[#1F2328] transition-all duration-300"
                >
                  <Github className="w-4 h-4 md:w-5 md:h-5" />
                </a>
                <a
                  href="https://www.instagram.com/abdurrahmanrahat47/"
                  target="_blank"
                  className="p-2.5 rounded-full border border-gray-300 dark:border-border text-dark dark:text-white hover:bg-[#FF5252] hover:border-[#FF5252] transition-all duration-300"
                >
                  <Instagram className="w-4 h-4 md:w-5 md:h-5" />
                </a>
                <a
                  href="https://x.com/rahat965"
                  target="_blank"
                  className="p-2.5 rounded-full border border-gray-300 dark:border-border text-dark dark:text-white hover:bg-[#1A90D9] hover:border-[#1A90D9] transition-all duration-300"
                >
                  <FaTwitter className="w-4 h-4 md:w-5 md:h-5" />
                </a>
              </div>
            </div>

            {/* RIGHT SIDE – FORM */}
            <div className="col-span-12 md:col-span-7">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-800 dark:text-gray-200">
                Let’s Discuss Your Project
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Always available for freelancing if the right project comes
                along.
              </p>

              <FormSection />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
