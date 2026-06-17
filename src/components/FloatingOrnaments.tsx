const ornaments = ['✦', '✧', '✶', '❋', '✦', '✧'];

export function FloatingOrnaments() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-[8%] top-24 h-48 w-48 rounded-full bg-rose/30 blur-3xl" />
      <div className="absolute right-[12%] top-40 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute bottom-16 left-[20%] h-64 w-64 rounded-full bg-denim/20 blur-3xl" />
      {ornaments.map((ornament, index) => (
        <span key={`${ornament}-${index}`} className={`star star-${index + 1}`}>
          {ornament}
        </span>
      ))}
    </div>
  );
}
