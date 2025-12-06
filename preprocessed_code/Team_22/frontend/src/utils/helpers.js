export const formatTime = (timestamp) => {
const date = new Date(timestamp);
return date.toLocaleTimeString([], {
hour: "2-digit",
minute: "2-digit",
});
};
export const formatDate = (date) => {
return new Date(date).toLocaleDateString([], {
year: "numeric",
month: "short",
day: "numeric",
});
};
export const getRelativeTime = (timestamp) => {
const now = new Date();
const time = new Date(timestamp);
const diffInSeconds = Math.floor((now - time) / 1000);
if (diffInSeconds < 60) {
return "Just now";
}
const diffInMinutes = Math.floor(diffInSeconds / 60);
if (diffInMinutes < 60) {
return `${diffInMinutes} minute${diffInMinutes === 1 ? "" : "s"} ago`;
}
const diffInHours = Math.floor(diffInMinutes / 60);
if (diffInHours < 24) {
return `${diffInHours} hour${diffInHours === 1 ? "" : "s"} ago`;
}
const diffInDays = Math.floor(diffInHours / 24);
return `${diffInDays} day${diffInDays === 1 ? "" : "s"} ago`;
};
export const debounce = (func, delay) => {
let timeoutId;
return (...args) => {
clearTimeout(timeoutId);
timeoutId = setTimeout(() => func.apply(null, args), delay);
};
};
export const throttle = (func, delay) => {
let timeoutId;
let lastExecTime = 0;
return (...args) => {
const currentTime = Date.now();
if (currentTime - lastExecTime > delay) {
func.apply(null, args);
lastExecTime = currentTime;
} else {
clearTimeout(timeoutId);
timeoutId = setTimeout(() => {
func.apply(null, args);
lastExecTime = Date.now();
}, delay - (currentTime - lastExecTime));
}
};
};
export const copyToClipboard = async (text) => {
try {
if (navigator.clipboard && navigator.clipboard.writeText) {
await navigator.clipboard.writeText(text);
return true;
} else {
const textArea = document.createElement("textarea");
textArea.value = text;
textArea.style.position = "fixed";
textArea.style.left = "-999999px";
textArea.style.top = "-999999px";
document.body.appendChild(textArea);
textArea.focus();
textArea.select();
const success = document.execCommand("copy");
document.body.removeChild(textArea);
return success;
}
} catch (error) {
console.error("Failed to copy to clipboard:", error);
return false;
}
};
export const getRandomColor = () => {
const colors = [
"#FFEB3B",
"#E91E63",
"#9C27B0",
"#673AB7",
"#3F51B5",
"#2196F3",
"#03A9F4",
"#00BCD4",
"#009688",
"#4CAF50",
"#8BC34A",
"#CDDC39",
"#FFC107",
"#FF9800",
"#FF5722",
"#795548",
];
return colors[Math.floor(Math.random() * colors.length)];
};
export const isMobile = () => {
return window.innerWidth <= 768;
};
export const scrollToElement = (elementId, offset = 0) => {
const element = document.getElementById(elementId);
if (element) {
const topPosition = element.offsetTop - offset;
window.scrollTo({
top: topPosition,
behavior: "smooth",
});
}
};
export const getInitials = (name) => {
if (!name) return "";
const names = name.trim().split(" ");
if (names.length === 1) {
return names[0].charAt(0).toUpperCase();
}
return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
};
export const isWhitespace = (str) => {
return !str || !str.trim();
};
export const truncateText = (text, maxLength, suffix = "...") => {
if (!text || text.length <= maxLength) return text;
return text.substring(0, maxLength - suffix.length) + suffix;
};
export const deepClone = (obj) => {
return JSON.parse(JSON.stringify(obj));
};
export const groupBy = (array, key) => {
return array.reduce((groups, item) => {
const group = item[key];
if (!groups[group]) {
groups[group] = [];
}
groups[group].push(item);
return groups;
}, {});
};