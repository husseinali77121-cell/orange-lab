"use client";

import { useLiveHours } from "./LiveHours";
import { WEEK_SCHEDULE } from "@/lib/hours";

/** Weekly opening-hours table with today highlighted (Cairo time). */
export function HoursTable({ className = "" }: { className?: string }) {

  const openState = useLiveHours();
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-card border border-line bg-white">
        <table className="w-full text-start text-[15px]">
          <caption className="sr-only">مواعيد العمل الأسبوعية لمعمل أورانج</caption>
          <tbody>
            {WEEK_SCHEDULE.map((row) => {
              const today = row.day === openState?.today;
              return (
                <tr
                  key={row.day}
                  className={`border-b border-line/70 last:border-0 ${
                    today ? "bg-brand-soft/70 font-bold" : ""
                  }`}
                >
                  <th scope="row" className="px-4 py-2.5 text-start font-semibold">
                    {row.label}
                    {today && <span className="ms-2 text-[12px] text-brand-dark">(النهارده)</span>}
                  </th>
                  <td
                    className={`px-4 py-2.5 text-end font-semibold ${
                      row.open ? "text-wa" : "text-red-700"
                    }`}
                  >
                    {row.hours}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 rounded-xl bg-brand-soft/70 px-4 py-3 text-[13.5px] font-semibold text-brand-deep">
        🏠 السحب المنزلي متاح بالحجز المسبق حسب المنطقة والمواعيد المتاحة – حتى في أيام إجازة الفرع.
      </p>
    </div>
  );
}
