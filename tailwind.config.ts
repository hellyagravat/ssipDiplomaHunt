import type { Config } from "tailwindcss";

// export default {
//   content: [
//     "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
//   ],
//   theme: {
//     extend: {
//       animation: {
//         "zoom-out": "zoomOut 3s ease-out forwards",
//       },
//       keyframes: {
//         zoomOut: {
//           "0%": { transform: "scale(1)" },
//           "100%": { transform: "scale(0.8)", opacity: 0 },
//         },
//       },
//     },
//   },
//   plugins: [require('daisyui')],
//   daisyui: {
//     themes: [], // Add themes here
//   },
// } satisfies Config;

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      animation: {
        "zoom-out": "zoomOut 3s ease-out forwards",
      },
      keyframes: {
        zoomOut: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(0.8)", opacity: "0" },
        },
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [],
  },
} satisfies Config;