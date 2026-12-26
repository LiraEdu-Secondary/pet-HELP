type SummaryItemProps = {
  label: string;
  value: string;
};

export default function SummaryItem({ label, value }: SummaryItemProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-[14px] bg-[#fff7f0] px-[18px] py-3.5">
      <dt className="text-[13px] text-[#6b7280]">{label}</dt>
      <dd className="font-semibold wrap-break-word text-[#1f2937]">{value}</dd>
    </div>
  );
}
