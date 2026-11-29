import { useState } from "react";

function ProductNavigation() {
  const [activeTab, setActiveTab] = useState("features");

  const scrollToSection = (e) => {
    const tabElem = e.target.closest(".tab");
    if (!tabElem) return;

    const dataTab = tabElem.dataset.tab;
    const targetElem = document.getElementById(dataTab);

    if (targetElem) {
      targetElem.scrollIntoView({ behavior: "smooth" });
      setActiveTab(dataTab);
    }
  };

  return (
    <div
      onClick={scrollToSection}
      className="flex-ic gap-2 max-[370px]:text-sm lg:font-IRANSansX-Medium lg:text-2xl mb-4 lg:mb-8 text-secondary-400 *:bg-white *:px-2.5 *:py-1.5 *:rounded-small *:cursor-pointer"
    >
      <div
        className={`tab transition-colors ${activeTab === "features" ? "bg-secondary-10! text-secondary-400" : ""}`}
        data-tab="features"
      >
        ویژگی های محصول
      </div>
      <div
        className={`tab transition-colors ${activeTab === "description" ? "bg-secondary-10! text-secondary-400" : ""}`}
        data-tab="description"
      >
        توضیحات
      </div>
      <div
        className={`tab transition-colors ${activeTab === "comments" ? "bg-secondary-10! text-secondary-400" : ""}`}
        data-tab="comments"
      >
        نظرات
      </div>
    </div>
  );
}

export default ProductNavigation;
