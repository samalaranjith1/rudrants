interface SampleContentNoticeProps {
  children: string;
}

export function SampleContentNotice({ children }: SampleContentNoticeProps) {
  return (
    <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <strong>Illustrative sample content:</strong> {children}
    </p>
  );
}
