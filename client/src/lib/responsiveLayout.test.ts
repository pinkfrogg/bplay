import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const albumPage = readFileSync(new URL("../pages/AlbumPage.tsx", import.meta.url), "utf8");

describe("responsive public layout", () => {
  it("anchors the mobile header walker below the brand while preserving native video proportions", () => {
    expect(css).toContain(".collection-rail { padding: 14px 20px 18px; }");
    expect(css).toContain(".rail-brand { padding-bottom: 112px; }");
    expect(css).toContain(".header-walk { right: 0; bottom: 0; left: 0; height: 112px; }");
    expect(css).toContain(".header-walk-pass, .header-walk-video { bottom: -1px; width: auto; height: min(112px, 30vw); object-fit: contain; }");
    expect(css).toContain(".rail-search { margin-top: 4px; }");
  });

  it("keeps narrow transport controls and album packages contained without a player volume control", () => {
    expect(css).toContain(".transport { position: relative; width: 100%; min-width: 0; box-sizing: border-box;");
    expect(css).toContain(".control-row { display: flex; justify-content: center; gap: 11px; }");
    expect(css).not.toContain(".volume-control");
    expect(albumPage).not.toContain("volume-control");
    expect(css).toContain(".album-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }");
    expect(css).toContain(".album-card, .album-card:hover, .album-card:focus-visible, .album-card:focus-within { min-height: 190px; overflow: hidden; isolation: isolate; }");
    expect(css).toContain(".album-card-copy { position: absolute; z-index: 4;");
    expect(css).toContain(".dvd-case { left: 11px; top: 13px; width: 72px; height: 95px; }");
    expect(css).toContain(".album-disc { right: 10px; top: 15px; width: 90px; transform: translateX(-34px) rotate(-4deg); }");
  });

  it("keeps the now-playing title and controls below the cover on wide screens", () => {
    expect(css).toContain(".now-playing-grid { display: flex; align-items: flex-start; gap: clamp(24px, 6vw, 90px); height: clamp(340px, 52vh, 500px); flex: 0 0 auto;");
    expect(css).toContain(".now-playing-track-details { align-self: stretch; width: 100%; min-width: 0; margin: 0; text-align: left; }");
    expect(css).toContain(".now-playing-controls .visualizer { width: 100%; margin: 14px 0 0; }");
    expect(css).toContain(".now-playing-cover { position: relative; top: -10px;");
    expect(css).toContain(".now-playing-layer--no-lyrics .now-playing-cover { top: -220px;");
    expect(css).toContain(".now-playing-mobile-tabs button.is-active { background: #573c42;");
    expect(albumPage.indexOf('className="now-playing-grid"')).toBeLessThan(albumPage.indexOf('className="now-playing-track-details"'));
    expect(albumPage.indexOf('className="now-playing-track-details"')).toBeLessThan(albumPage.indexOf('className="now-playing-controls"'));
  });

  it("styles only the wide now-playing progress, lyric icon, and equalizer", () => {
    const wideStyles = css.split("@media (min-width: 761px) {")[1].split("@media (max-width: 760px) {")[0];
    const mobileStyles = css.split("@media (max-width: 760px) {")[1];

    expect(wideStyles).toContain(".now-playing-transport .progress-scrubber { height: 15px; min-height: 15px; padding: 0; line-height: 15px; -webkit-appearance: none; appearance: none;");
    expect(wideStyles).toContain("background-image: linear-gradient(to right, #c27587 0%, #c27587 var(--progress), rgba(255,255,255,.15)");
    expect(wideStyles).toContain(".now-playing-transport .progress-scrubber::-webkit-slider-runnable-track { height: 5px; background: transparent;");
    expect(wideStyles).toContain(".now-playing-transport .progress-scrubber::-webkit-slider-thumb { margin-top: -5px; }");
    expect(wideStyles).toContain("backdrop-filter: none; -webkit-backdrop-filter: none;");
    expect(wideStyles).toContain(".now-playing-controls .spectrum-bars i { border-radius: 999px; }");
    expect(wideStyles).toContain(".now-playing-cover .record-presentation { aspect-ratio: 1 / .75; margin: 0; filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.35)); }");
    expect(wideStyles).toContain(".now-playing-track-details { grid-column: 1; grid-row: 3; margin-top: 18px; transform: none; }");
    expect(wideStyles).toContain(".now-playing-cover { top: 0; grid-column: 1; grid-row: 2; align-items: flex-start;");
    expect(wideStyles).toContain("margin: 20px 0 0;");
    expect(wideStyles).toContain(".now-playing-layer { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: 40px auto auto minmax(0, 1fr) 100px;");
    expect(wideStyles).toContain(".now-playing-transport .control-row .now-playing-lyric-toggle { position: static;");
    expect(wideStyles).toContain("color: #f1e6df; background: transparent; border: 0; border-radius: 0; box-shadow: none; filter: none; backdrop-filter: none;");
    expect(wideStyles).toContain(".now-playing-transport { display: flex; flex-direction: column; justify-content: space-between;");
    expect(wideStyles).toContain(".now-playing-bottom-bar { position: relative; grid-column: 1 / -1; grid-row: 5; display: flex; align-items: stretch; justify-content: center; width: 100vw; min-height: 100px;");
    expect(wideStyles).toContain("background: rgba(255,255,255,.04); border: 0;");
    expect(wideStyles).toContain("linear-gradient(to right, transparent, rgba(255,255,255,.2) 15%, rgba(255,255,255,.2) 85%, transparent)");
    expect(wideStyles).toContain(".now-playing-lyrics::before { top: 0; }");
    expect(wideStyles).toContain(".now-playing-lyrics::after { bottom: 0; }");
    expect(mobileStyles).toContain(".now-playing-lyric-toggle { display: none; }");
    expect(mobileStyles).toContain(".now-playing-cover { top: 0; display: none;");
    expect(albumPage).toContain("<MessageSquareQuote size={22} />");
    expect(albumPage).toContain("{showLyricToggle && lyricCues.length > 0 && <button className={`now-playing-lyric-toggle");
    expect(albumPage).toContain('imageUrl: "https://file.garden/ajiuqJaWwnaROsKw/barbie-assets/ap1%20(3).png"');
    expect(albumPage).toContain('style={{ "--progress": `${progressPercent}%` } as React.CSSProperties}');
  });
});
