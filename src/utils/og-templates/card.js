import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import satori from "satori";
import loadGoogleFonts from "../loadGoogleFont";

// Artwork, LCARS bar and HAJEK.NO wordmark. Only the text is drawn per card.
// X covers the bottom ~60px with its own title label, so keep that area free of text.
const background = readFile(resolve("src/utils/og-templates/background.png"), "base64");

function titleSize(title) {
  if (title.length <= 16) return 92;
  if (title.length <= 32) return 76;
  if (title.length <= 48) return 66;
  if (title.length <= 70) return 60;
  if (title.length <= 90) return 54;
  return 46;
}

/** Social link card (1200 x 630) shared by blog posts and the site default. */
export default async function ogCard({ title, subtitle }) {
  const text = [
    {
      type: "div",
      props: {
        style: {
          fontSize: titleSize(title),
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: "-0.035em",
        },
        children: title,
      },
    },
  ];

  if (subtitle) {
    text.push({
      type: "div",
      props: {
        style: { width: 520, marginTop: 20, color: "#c4c4c4", fontSize: 30, lineHeight: 1.35 },
        children: subtitle,
      },
    });
  }

  return satori(
    {
      type: "div",
      props: {
        style: { display: "flex", width: "100%", height: "100%", background: "#000" },
        children: [
          {
            type: "img",
            props: {
              src: `data:image/png;base64,${await background}`,
              width: 1200,
              height: 630,
              style: { position: "absolute", left: 0, top: 0 },
            },
          },
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                left: 56,
                top: 124,
                width: 600,
                height: 350,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                color: "#fafafa",
                fontFamily: "Inter",
              },
              children: text,
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: await loadGoogleFonts(title + (subtitle ?? "")),
    },
  );
}
