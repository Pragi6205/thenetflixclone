import React, { useState } from "react";
import { MdAdd, MdClose } from "react-icons/md";

/**
 * Questions Component (FAQ Section)
 * Netflix-style frequently asked questions accordion
 * Features: Smooth animations, interactive expand/collapse
 */
function Questions() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const questionAns = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices. You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one low fixed monthly price. Plans range from ₹149 to ₹999 per month. No extra costs, no contracts.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. No cancellation fees – start or stop your account anytime.",
    },
    {
      question: "What can I watch on Netflix?",
      answer:
        "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
    },
    {
      question: "Is Netflix good for kids?",
      answer:
        "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids are able to watch and block specific titles you don't want kids to see.",
    },
  ];

  return (
    <div className="w-full bg-black py-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Frequently Asked Questions
        </h2>

        {/* Accordions */}
        <div className="space-y-2">
          {questionAns.map((item, index) => (
            <div
              key={index}
              className="border border-gray-800 rounded-lg overflow-hidden transition-all duration-300 hover:border-gray-700"
            >
              {/* Question Button */}
              <button
                onClick={() => handleToggle(index)}
                className="w-full px-6 py-4 bg-gray-900 hover:bg-gray-800 transition-colors duration-300 flex items-center justify-between"
              >
                <span className="text-lg md:text-xl font-medium text-white text-left">
                  {item.question}
                </span>
                <span
                  className={`text-red-600 text-2xl transition-transform duration-300 flex-shrink-0 ${
                    activeIndex === index ? "rotate-45" : ""
                  }`}
                >
                  {activeIndex === index ? (
                    <MdClose size={28} />
                  ) : (
                    <MdAdd size={28} />
                  )}
                </span>
              </button>

              {/* Answer Content */}
              <div
                className={`bg-gray-950 border-t border-gray-800 overflow-hidden transition-all duration-300 ${
                  activeIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-6 py-4 text-gray-300 text-base leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-lg mb-4">
            Ready to watch? Enter your email to create or restart your membership.
          </p>
          <button className="netflix-btn px-8 py-3">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default Questions;

