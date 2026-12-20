import ContactContainer from "@/components/containers/ContactContainer";
import { Mail, Phone } from "lucide-react";

const contacts = [
  {
    label: "Email",
    value: "hi.imben.nguyen@gmail.com",
    href: "mailto:hi.imben.nguyen@gmail.com",
    icon: Mail,
  },
  {
    label: "Vietnam",
    value: "+84 976 309 431",
    href: "tel:+84976309431",
    icon: Phone,
  },
  {
    label: "United States",
    value: "+1 650 669 7328",
    href: "tel:+16506697328",
    icon: Phone,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-28 bg-black px-6 py-16 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
            Let&apos;s Build Something{" "}
            <span className="text-primary">Together.</span>
          </h2>

          <p className="mt-5 max-w-lg leading-relaxed text-neutral-300">
            I&apos;m open to software engineering opportunities, meaningful
            projects, and professional connections. Feel free to reach out.
          </p>

          <div className="mt-8 space-y-4">
            {contacts.map((contact) => {
              const Icon = contact.icon;

              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="group flex items-center gap-4"
                >
                  <div className="rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
                    <Icon size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-neutral-400">
                      {contact.label}
                    </p>
                    <p className="text-sm font-semibold text-white transition-colors group-hover:text-primary md:text-base">
                      {contact.value}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <ContactContainer />
      </div>
    </section>
  );
}
