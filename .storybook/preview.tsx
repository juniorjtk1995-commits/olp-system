import type { Preview } from "@storybook/nextjs-vite";
import { themes } from "storybook/theming";
import { brandFont } from "../styles/fonts";
import "../app/globals.css";

// Tokens are declared on :root, so the font variable must be there too.
document.documentElement.classList.add(brandFont.variable);

const preview: Preview = {
  parameters: {
    layout: "centered",
    docs: { theme: themes.dark },
    backgrounds: {
      options: { olp: { name: "OLP", value: "#0f0f0f" } },
    },
  },
  initialGlobals: { backgrounds: { value: "olp" } },
};

export default preview;
