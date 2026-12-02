"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FAQItem } from "@/lib/data";

interface FAQProps {
  items: FAQItem[];
  title?: string;
}

export default function FAQ({ items, title = "سوالات متداول" }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="text-right">
      <h2 className="text-[16px] font-medium leading-6 text-black md:text-[32px] md:leading-[50px] md:text-[#111]">{title}</h2>
      <div className="mt-[18px] flex flex-col gap-2 md:mt-[6px] md:block">
        {items.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          return (
            <div key={item.id} className="border-b border-[#111]">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-5 pb-2 text-right text-[16px] font-light leading-6 text-black md:min-h-[65px] md:items-end md:text-[20px] md:leading-[32px] md:text-[#111] transition-colors hover:text-[#1c5df7]"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span>{item.question}</span>
                {isOpen ? (
                  <Minus className="size-[18px] shrink-0 md:mb-[3px] md:size-6" strokeWidth={2} />
                ) : (
                  <Plus className="size-[18px] shrink-0 md:mb-[3px] md:size-6" strokeWidth={2} />
                )}
              </button>
              {isOpen && (
                <p id={panelId} className="max-w-[1000px] pb-5 text-[16px] font-light leading-8 text-[#555]">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
