/** The claim above it, acted out once. It rests with the record in the ledger. */
export function Signal() {
  return (
    <div className="text-sm text-on-band-soft sm:text-base">
      <div className="signal relative h-6" aria-hidden="true">
        <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-on-band/50" />
        <div className="signal-gap absolute top-0 left-[42%] h-6 w-[30%] scale-x-0 bg-band" />
        <div className="absolute top-1/2 left-0 size-3 -translate-y-1/2 rounded-full bg-on-band" />
        <div className="absolute top-1/2 right-0 size-6 -translate-y-1/2 rounded-md border-2 border-on-band" />
        <div className="signal-record absolute top-0 left-0 size-6">
          <div className="absolute inset-1.5 rounded-xs bg-highlight" />
        </div>
      </div>
      <ol className="mt-2 flex justify-between gap-3 leading-snug">
        <li className="w-1/3">Saved on the phone</li>
        <li className="w-1/3 text-center">Signal lost, sent again</li>
        <li className="w-1/3 text-right">One entry in the ledger</li>
      </ol>
    </div>
  );
}
