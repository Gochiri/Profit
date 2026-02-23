/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#092f4d",
                accent: "#2fd9b4",
                accent2: "#1fb1e2",
                background: "#ffffff",
                dark: "#051A2B"
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                drama: ['"Playfair Display"', 'serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            }
        },
    },
    plugins: [],
}
