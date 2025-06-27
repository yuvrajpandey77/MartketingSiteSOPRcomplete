import React from "react";
import "../AutoMarquee.css"; // Ensure you import the styles

const AutoMarquee = () => {
  return (
    <div className="auto-marquee-root">
      <section className="marquee" style={{ "--char-count": 28 } as React.CSSProperties}>
        <div className="marquee--inner">
          {Array.from({ length: 6 }).map((_, i) => (
            <p key={i} aria-hidden={i !== 0}>
             We are in Lucknow-Dubai-Saudi
            </p>
          ))}
        </div>
      </section>

     


      <section className="marquee" style={{ "--char-count": 24 } as React.CSSProperties}>
        <div className="marquee--inner">
          {Array.from({ length: 6 }).map((_, i) => (
            <p key={i} aria-hidden={i !== 0}>
              We are in Lucknow-Dubai-Saudi
            </p>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AutoMarquee;
