import React from "react";

/**
 * Consistent editorial section header with optional eyebrow, title, subtitle, and right-side action slot.
 */
const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  action,
  align = "left",
  className = "",
}) => {
  const isCentered = align === "center";

  return (
    <div
      className={`flex flex-col ${
        isCentered
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between"
      } gap-3 mb-7 ${className}`}
    >
      <div className={isCentered ? "max-w-xl" : "max-w-2xl"}>
        {eyebrow && (
          <p className="font-editorial italic text-[15px] md:text-[17px] tracking-wide text-[#50603b] mb-1">
            {eyebrow}
          </p>
        )}
        <h2 className="text-[26px] sm:text-[32px] md:text-[36px] font-normal leading-[1.12] text-[#1e241b]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-[14px] md:text-[15px] text-[#5b6357] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export default SectionHeader;
