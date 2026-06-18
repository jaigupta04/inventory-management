import { cn } from "../../utils/cn.js";

export function SummaryCard({ title, value, subtitle, icon: Icon, tone = "default" }) {
  return (
    <div className={cn(tone === "alert" ? "panel-muted" : "panel", "p-6")}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-lg text-slate-500">{title}</p>
          <h3
            className={cn(
              "mt-6 break-words text-4xl font-bold leading-none xl:text-[2.65rem]",
              tone === "alert" && "text-rose-500",
            )}
          >
            {value}
          </h3>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
        </div>
        <div
          className={cn(
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
            tone === "alert" ? "bg-rose-100 text-rose-500" : "bg-slate-100 text-slate-900",
          )}
        >
          <Icon size={26} />
        </div>
      </div>
    </div>
  );
}
