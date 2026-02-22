import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { HiChevronDown } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

function TermsOfUse() {
  const { t } = useTranslation();
      const navigate = useNavigate();
  // const faqs = [
  //   {
  //     question: "1. Acceptance of Terms",
  //     answer:
  //       "By accessing or using the TPay Digital Exchange platform, you ('User') agree to be bound by these Terms of Use, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law.",
  //   },
  //   {
  //     question: "2. Use of Services",
  //     answer:
  //       "TPay operates as a decentralized protocol that connects users' crypto wallets to facilitate peer-to-peer token swaps, liquidity provisioning, and participation in decentralized governance. TPay is a non-custodial platform; we never take custody of your funds, control your private keys, or manage your trades directly. All transactions occur directly between users on the blockchain via smart contracts.",
  //   },
  //   {
  //     question: "3. Account Security",
  //     answer:
  //       "You are solely responsible for maintaining the confidentiality and security of your crypto wallet credentials, private keys, and any associated passwords. TPay Digital Exchange is a non-custodial platform and does not store your private keys or personal funds. We are not responsible for any losses incurred due to compromised wallet security, phishing attempts, or unauthorized access to your account where such incidents are not directly attributable to TPay's platform vulnerabilities.",
  //   },
  //   {
  //     question: "4. Prohibited Activities",
  //     answer:
  //       "Users are prohibited from engaging in any activities on or through the TPay platform that are illegal, fraudulent, harmful, or violate these Terms of Use. This includes, but is not limited to: money laundering, terrorist financing, market manipulation (e.g., wash trading), distribution of malware, phishing attempts, unauthorized access to systems, or any activity that could disrupt the integrity or performance of the TPay Protocol or its users.",
  //   },
  //   {
  //     question: "5. Termination",
  //     answer:
  //       "TPay Digital Exchange reserves the right to suspend or terminate your access to the platform, or any part thereof, at our sole discretion, without notice, for conduct that we believe violates these Terms of Use or is harmful to other users of the platform, third parties, or TPay itself. Upon termination, your right to use the platform will immediately cease. Sections related to disclaimers, limitation of liability, and governing law shall survive any termination.",
  //   },
  // ];

  const faqs = t("TermsOfUse.FAQs", { returnObjects: true });

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const handleRedirectHome = ()=>{
    navigate("/")
  }

  return (
    <div className="px-52 py-10 min-[320px]:px-6 min-[320px]:py-4 lg:px-32 lg:py-10 xl:px-52">
      <h1 className="text-3xl font-bold min-[320px]:text-lg sm:text-3xl">
        {t("TermsOfUse.TermsTitle")}
      </h1>

      <p className="sr-only">{t("TermsOfUse.faqInstructions", "Use Enter or Space to expand and collapse each item")}</p>

      <div className="w-full mx-auto mt-10">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-[#3B4754] rounded-xl shadow-sm overflow-hidden"
            >
              <button
                id={`faq-button-${index}`}
                type="button"
                className="w-full flex justify-between items-center p-4 text-left font-medium text-white hover:bg-[#1f1d1d] transition"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-panel-${index}`}
              >
                {faq.question}
                <span
                  className={`transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <HiChevronDown aria-hidden="true" />
                </span>
              </button>
              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-button-${index}`}
                className={`transition-all duration-500 ease-in-out overflow-hidden text-[#9CABBA] bg-[#293038] min-[320px]:text-xs md:text-base ${
                  openIndex === index ? "max-h-screen p-4" : "max-h-0 p-0"
                }`}
                aria-hidden={openIndex !== index}
                tabIndex={openIndex === index ? 0 : -1}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-center mx-auto items-center">
          <button onClick={handleRedirectHome} className="text-xl font-bold bg-[#0D80F2] px-6 py-2 rounded-lg hover:bg-[#4c9ded] duration-300 cursor-pointer">
            {t("TermsOfUse.IAgree")}
          </button>
          <p class="text-[#9CABBA] mt-5 mb-6 text-sm min-[320px]:text-xs md:text-base">
            {t("TermsOfUse.PrivacyPolicy")}
          </p>
        </div>
      </div>
    </div>
  );
}

export default TermsOfUse;
