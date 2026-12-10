"use client";

import { useState, type CSSProperties } from "react";
import { Minus, Plus } from "lucide-react";
import type { FAQItem } from "@/lib/data";
import SplitWords from "./SplitWords";

interface FAQProps {
  items: FAQItem[];
  title?: string;
}

export default function FAQ({ items, title = "سوالات متداول" }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="text-right">
      <h2 data-reveal="words" className="text-[16px] font-medium leading-6 text-black md:text-[32px] md:leading-[50px] md:text-[#111]">
        <SplitWords text={title} />
      </h2>
      <div className="mt-[18px] flex flex-col gap-2 md:mt-[6px] md:block">
        {items.map((item, i) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          return (
            <div
              key={item.id}
              data-reveal="up"
              style={{ "--i": i + 1 } as CSSProperties}
              className="group/faq relative border-b border-[#111] after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-right after:scale-x-0 after:bg-[#1c5df7] after:transition-transform after:duration-700 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100 data-[open=true]:after:scale-x-100"
              data-open={isOpen}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-5 pb-2 text-right text-[16px] font-light leading-6 text-black md:min-h-[65px] md:items-end md:text-[20px] md:leading-[32px] md:text-[#111] transition-colors hover:text-[#1c5df7]"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/faq:-translate-x-1">
                  {item.question}
                </span>
                <span className="relative grid size-[18px] shrink-0 place-items-center md:mb-[3px] md:size-6">
                  <Plus
                    className={`absolute size-full transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "rotate-180 opacity-0" : ""}`}
                    strokeWidth={2}
                  />
                  <Minus
                    className={`absolute size-full transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "" : "-rotate-180 opacity-0"}`}
                    strokeWidth={2}
                  />
                </span>
              </button>
              <div
                id={panelId}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p
                    className={`max-w-[1000px] pb-5 pt-1 text-[16px] font-light leading-8 text-[#555] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? "translate-y-0" : "-translate-y-3"
                    }`}
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
