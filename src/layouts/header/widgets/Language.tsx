"use client";

import { LanguagesItems } from "@/data/layout/Header";
import { ChangeLngType } from "@/types/layout";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

const Language = () => {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.resolvedLanguage;
  const router = useRouter();

  const [dropdownShow, setDropdownShow] = React.useState(false);
  const toggleDropdown = () => setDropdownShow((prev) => !prev);

  const changeLng = (item: ChangeLngType) => {
    i18n.changeLanguage(item.data);
    toggleDropdown();
  };

  useEffect(() => {
    LanguagesItems.find((item) => item.data === currentLanguage);
    router.refresh();
  }, [currentLanguage, router]);

  return (
    <li className="language-nav">
      <div className={`translate_wrapper ${dropdownShow ? "active" : ""}`}>
        <div className="current_lang">
          <div className="lang" onClick={toggleDropdown}>
            {LanguagesItems.map((item, index) => {
              if (item.data == currentLanguage) {
                return <i key={index} className={`flag-icon flag-icon-${item.countryCode}`}></i>;
              }
            })}
            <span className="lang-txt">{currentLanguage?.toUpperCase()}</span>
          </div>
        </div>

        <div className={`more_lang ${dropdownShow ? "active" : ""}`}>
          {LanguagesItems.map((item, index) => (
            <div
              key={index}
              className={`lang ${currentLanguage === item.data ? "selected" : ""}`}
              onClick={() => {
                changeLng(item);
              }}
            >
              <i className={`flag-icon flag-icon-${item.countryCode}`}></i>
              <span className="lang-txt">
                {item.language}
                {item.subtitle && <span> {item.subtitle}</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
    </li>
  );
};
export default Language;
