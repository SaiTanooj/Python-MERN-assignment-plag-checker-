import { COLORS, STICKY_NOTE_COLORS } from "../utils/constants";
export const theme = {
colors: {
...COLORS,
stickyNotes: STICKY_NOTE_COLORS,
},
fonts: {
primary: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
heading: '"Roboto", "Helvetica Neue", Arial, sans-serif',
monospace: '"Courier New", monospace',
},
fontSizes: {
xs: "0.75rem",
sm: "0.875rem",
md: "1rem",
lg: "1.125rem",
xl: "1.25rem",
"2xl": "1.5rem",
"3xl": "1.875rem",
"4xl": "2.25rem",
},
fontWeights: {
light: 300,
normal: 400,
medium: 500,
semibold: 600,
bold: 700,
},
lineHeights: {
tight: 1.25,
normal: 1.5,
relaxed: 1.75,
},
spacing: {
0: "0",
1: "0.25rem",
2: "0.5rem",
3: "0.75rem",
4: "1rem",
5: "1.25rem",
6: "1.5rem",
8: "2rem",
10: "2.5rem",
12: "3rem",
16: "4rem",
20: "5rem",
24: "6rem",
},
borderRadius: {
none: "0",
sm: "0.125rem",
md: "0.375rem",
lg: "0.5rem",
xl: "0.75rem",
"2xl": "1rem",
full: "9999px",
},
shadows: {
sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
md: "0 4px 6px rgba(0, 0, 0, 0.1)",
lg: "0 10px 15px rgba(0, 0, 0, 0.1)",
xl: "0 20px 25px rgba(0, 0, 0, 0.15)",
stickyNote: "0 2px 8px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.2)",
stickyNoteHover:
"0 4px 12px rgba(0, 0, 0, 0.2), 0 2px 6px rgba(0, 0, 0, 0.25)",
},
breakpoints: {
xs: "0px",
sm: "576px",
md: "768px",
lg: "992px",
xl: "1200px",
"2xl": "1400px",
},
zIndex: {
dropdown: 1000,
sticky: 1020,
fixed: 1030,
modal: 1050,
popover: 1060,
tooltip: 1070,
},
transitions: {
fast: "0.15s ease-in-out",
normal: "0.3s ease-in-out",
slow: "0.5s ease-in-out",
},
};
export const getColor = (colorPath) => {
return colorPath.split(".").reduce((obj, key) => obj[key], theme.colors);
};
export const getSpacing = (size) => {
return theme.spacing[size] || size;
};
export const getFontSize = (size) => {
return theme.fontSizes[size] || size;
};
export const getBreakpoint = (bp) => {
return theme.breakpoints[bp];
};
export const mediaQueries = {
up: (breakpoint) => `@media (min-width: ${theme.breakpoints[breakpoint]})`,
down: (breakpoint) => {
const bpValues = Object.values(theme.breakpoints);
const currentIndex = Object.keys(theme.breakpoints).indexOf(breakpoint);
const nextBreakpoint = bpValues[currentIndex + 1];
return nextBreakpoint
? `@media (max-width: calc(${nextBreakpoint} - 1px))`
: "";
},
between: (min, max) =>
`@media (min-width: ${theme.breakpoints[min]}) and (max-width: calc(${theme.breakpoints[max]} - 1px))`,
};
export default theme;