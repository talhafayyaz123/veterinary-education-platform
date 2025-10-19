import React from "react";
import styles from "./Accordion.module.css";

const Accordion = ({ className = "", question, children, index, router }) => {
  const openAccordion = async () => {
    let currentAccordionElement =
      document.querySelectorAll(".question-wrapper")[index];
    let linksHider = document.querySelectorAll(".links-hider");
    let allArrowIcons = document.querySelectorAll(".question-wrapper svg");
    let thisText = currentAccordionElement.nextElementSibling;
    let thisIcon = currentAccordionElement.querySelector("svg");

    await linksHider.forEach((hider) => {
      if (hider != thisText && hider.classList.contains("acc-opened")) {
        allArrowIcons.forEach((icon) => {
          if (icon.classList.contains("icon-rotated")) {
            icon.classList.remove("icon-rotated");
          }
        });

        hider.classList.remove("acc-opened");
        hider.style.maxHeight = 0;
      }
    });
    if (thisText?.classList.contains("acc-opened") === false) {
      thisText?.classList.add("acc-opened");
      thisText.style.maxHeight = thisText.scrollHeight + "px";
      thisIcon?.classList.add("icon-rotated");
    } else {
      thisText?.classList.remove("acc-opened");
      thisText.style.maxHeight = 0;
      if (thisIcon?.classList.contains("icon-rotated")) {
        thisIcon?.classList.remove("icon-rotated");
      }
    }
  };

  return (
    <div
      className={`${styles.qa_wrapper} ${className} ${
        router?.pathname?.includes("dashboard")
          ? styles.qa_wrapper_width
          : undefined
      } qa-wrapper transition`}
    >
      {/* question */}
      <div
        className={`${styles.question_wrapper} question-wrapper`}
        onClick={(e) => {
          openAccordion();
        }}
      >
        <h5 className={styles.question}>{question}</h5>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="var(--gray-icon)"
          className="transition"
        >
          <path
            fillRule="evenodd"
            d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      {/* answer */}
      <div className={`${styles.answer_wrapper} links-hider transition`}>
        {children}
      </div>
    </div>
  );
};

export default Accordion;
