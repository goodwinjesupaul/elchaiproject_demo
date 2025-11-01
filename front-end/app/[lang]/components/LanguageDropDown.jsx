"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

const languages = [
  { code: "en", label: "ENG", flag: "https://flagcdn.com/w40/gb.png" },
  { code: "it", label: "ITA", flag: "https://flagcdn.com/w40/it.png" },
  { code: "zh", label: "中文", flag: "https://flagcdn.com/w40/cn.png" },
  { code: "ru", label: "РУС", flag: "https://flagcdn.com/w40/ru.png" },
  { code: "ar", label: "عربي", flag: "https://flagcdn.com/w40/sa.png" },
];

const LanguageDropdown = () => {
  const router = useRouter();
  const pathname = usePathname();

  // Get the language code from the URL (e.g., /en/..., /it/...)
  const getLocaleFromPath = () => {
    const parts = pathname.split("/");
    if (languages.some((l) => l.code === parts[1])) {
      return parts[1];
    }
    return languages[0].code; // Fallback to default (en)
  };

  // Find the language object matching the code
  const getLanguageByCode = (code) => {
    return languages.find((l) => l.code === code) || languages[0];
  };

  // Set initial selected language from URL and update on navigation
  const [selected, setSelected] = useState(() =>
    getLanguageByCode(getLocaleFromPath())
  );
  const [open, setOpen] = useState(false);

  // Update selected language when pathname changes (i.e., on navigation)
  useEffect(() => {
    const currentLocale = getLocaleFromPath();
    setSelected(getLanguageByCode(currentLocale));
  }, [pathname]);

  // Helper to replace the locale in the current path
  const getPathWithLocale = (newLocale) => {
    const parts = pathname.split("/");
    if (languages.some((l) => l.code === parts[1])) {
      parts[1] = newLocale;
    } else {
      parts.splice(1, 0, newLocale);
    }
    return parts.join("/") || "/";
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          cursor: "pointer",
        }}
      >
        <div className="relative size-6 rounded-full overflow-hidden">
          <Image
            src={selected.flag}
            alt={`${selected.label} flag`}
            fill
            className="object-cover"
            sizes="24px"
          />
        </div>
        <span className=" !text-white text-[11px]">{selected.label}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="ml-1"
        >
          <path
            d="M3 5l3 3 3-3"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            background: "white",
            border: "1px solid #ccc",
            zIndex: 10,
            marginTop: 4,
            borderRadius: "4px",
            overflow: "hidden",
          }}
        >
          {languages.map((lang) => (
            <div
              key={lang.code}
              onClick={() => {
                setSelected(lang);
                setOpen(false);
                const newPath = getPathWithLocale(lang.code);
                router.push(newPath);
              }}
              style={{
                padding: "6px 10px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                background: selected.code === lang.code ? "#f0f0f0" : "white",
              }}
            >
              <div className="relative size-6 rounded-full overflow-hidden">
                <Image
                  src={lang.flag}
                  alt={`${lang.label} flag`}
                  fill
                  className="object-cover"
                  sizes="24px"
                />
              </div>
              <span className="text-primary text-black text-[11px]">
                {lang.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageDropdown;
