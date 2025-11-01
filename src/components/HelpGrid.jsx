import React from "react";

// Icon imports (images stored locally)
import imgBranches from "../assets/icon-versions.png";
import imgAccount from "../assets/icon-account.png";
import imgTeams from "../assets/icon-organizations.png";
import imgBilling from "../assets/icon-billing.png";
import imgAuth from "../assets/icon-authenticate.png";
import imgSupport from "../assets/icon-comment.png";

// Data list for help sections
const helpSections = [
  {
    icon: imgBranches,
    title: "Branches",
    text:
      "Abstract Branches lets you manage, version, and document your designs in one place.",
  },
  {
    icon: imgAccount,
    title: "Manage your account",
    text:
      "Configure your account settings, such as your email, profile details, and password.",
  },
  {
    icon: imgTeams,
    title: "Manage organizations, teams, and projects",
    text:
      "Use Abstract organizations, teams, and projects to organize your people and your work.",
  },
  {
    icon: imgBilling,
    title: "Manage billing",
    text: "Change subscriptions and payment details.",
  },
  {
    icon: imgAuth,
    title: "Authenticate to Abstract",
    text:
      "Set up and configure SSO, SCIM, and Just-in-Time provisioning.",
  },
  {
    icon: imgSupport,
    title: "Abstract support",
    text: "Get in touch with a human.",
  },
];

export default function HelpGrid() {
  return (
    <section className="bg-white py-20 px-8 max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
      {helpSections.map((section, i) => {
        return (
          <div key={i} className="flex gap-4">
            <img
              src={section.icon}
              alt={section.title}
              className="w-14 h-14 object-contain"
            />

            <div>
              <h3 className="font-semibold mb-1">{section.title}</h3>
              <p className="text-sm text-gray-700 mb-1">{section.text}</p>

              <button
                className="text-[#4C5FD5] text-sm font-medium hover:underline"
                type="button"
              >
                Learn More →
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}
