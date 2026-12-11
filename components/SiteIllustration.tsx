// Stand-in for the Adjarabet screenshots until real ones are available:
// an abstract browser window with a sports-betting layout, clearly labelled
// as an illustration. Swap for <Image> once screenshots exist.

const MATCHES = [
  ["1.85", "3.40", "4.10"],
  ["2.20", "3.10", "3.05"],
  ["1.42", "4.50", "6.80"],
];

export default function SiteIllustration({ domain, langs }: { domain: string; langs: string }) {
  return (
    <div className="shot wf" role="img" aria-label={`Illustration of the ${domain} layout`}>
      <div className="wf-bar">
        <i /><i /><i />
        <span className="wf-url">{domain}</span>
      </div>
      <div className="wf-body">
        <div className="wf-nav">
          <b className="wf-logo">a</b>
          <span /><span /><span />
          <em>{langs}</em>
        </div>
        <div className="wf-main">
          <div className="wf-hero" />
          {MATCHES.map((odds, i) => (
            <div className="wf-match" key={i}>
              <span className="wf-teams" />
              {odds.map((o, j) => (
                <span className="wf-odd" key={j}>{o}</span>
              ))}
            </div>
          ))}
        </div>
        <div className="wf-slip">
          <span className="wf-slip-title" />
          <span className="wf-line" />
          <span className="wf-line short" />
          <span className="wf-btn">Deposit</span>
        </div>
      </div>
      <span className="wf-tag">illustration · screenshots coming soon</span>
    </div>
  );
}
