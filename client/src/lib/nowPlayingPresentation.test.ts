import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const albumPage = readFileSync(new URL("../pages/AlbumPage.tsx", import.meta.url), "utf8");
const stylesheet = readFileSync(new URL("../index.css", import.meta.url), "utf8");

describe("now-playing presentation", () => {
  it("places the marquee title above the cover and lyrics row", () => {
    const headerIndex = albumPage.indexOf('className="now-playing-header"');
    const titleIndex = albumPage.indexOf('<div className="now-playing-track-details"><MarqueeTitle>');
    const gridIndex = albumPage.indexOf('className="now-playing-grid"');

    expect(headerIndex).toBeLessThan(titleIndex);
    expect(titleIndex).toBeLessThan(gridIndex);
    expect(stylesheet).toContain(".now-playing-track-details { width: 100%;");
    expect(stylesheet).toContain("text-align: left;");
  });

  it("shows the centered view toggle only when lyrics exist", () => {
    expect(albumPage).toContain("{lyricCues.length > 0 && <div className=\"now-playing-mobile-tabs\"");
    expect(stylesheet).toContain("left: 50%;");
    expect(stylesheet).toContain("transform: translate(-50%, -50%);");
  });

  it("keeps previous lyric lines clickable and resumes playback when seeking", () => {
    expect(stylesheet).toContain(".now-playing-lyrics .lyric-stage-line--past { color: rgba(241,230,223,.38); font-size: clamp(13px, 1.5vw, 17px); opacity: .8; pointer-events: auto; }");
    expect(albumPage).toContain("audio.currentTime = cue.start;");
    expect(albumPage).toContain("if (audio.paused)");
    expect(albumPage).toContain("audio.play().catch(() => setError(");
  });

  it("uses a blurred lyric glow without a box shadow", () => {
    expect(stylesheet).toContain("filter: blur(20px);");
    expect(stylesheet).not.toContain(".now-playing-lyrics .lyric-stage-line--current { z-index: 1; color: #fff8f4; font-size: clamp(22px, 2.8vw, 32px); font-weight: 600; opacity: 1; box-shadow:");
    expect(stylesheet).toContain(".now-playing-lyrics .lyric-stage-line--current { z-index: 1;");
  });
});
