type BylineProps = {
  author: string;
  date: string; // ISO date, e.g. 2026-11-25
};

const fmt = new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });

/** ISO date (2026-11-30) to the German display form (30.11.2026). */
export function formatDate(date: string): string {
  return fmt.format(new Date(`${date}T12:00:00Z`));
}

export function Byline({ author, date }: BylineProps) {
  return (
    <dl className="byline">
      <div className="cell">
        <dt>Autor</dt>
        <dd>{author === "Jay Whey" ? <a href="/autor/jay-whey">{author}</a> : author}</dd>
      </div>
      <div className="cell">
        <dt>Stand</dt>
        <dd>
          <time dateTime={date}>{formatDate(date)}</time>
        </dd>
      </div>
      <div className="cell cell--wide">
        <dt>Betreiber</dt>
        <dd>Betrieben von Telju Fitness BeNeLux B.V., einem der verglichenen Hersteller.</dd>
      </div>
    </dl>
  );
}
