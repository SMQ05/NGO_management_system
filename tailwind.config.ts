import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: 'hsl(146, 100%, 28%)',
                    foreground: 'hsl(0, 0%, 100%)',
                },
                secondary: {
                    DEFAULT: 'hsl(42, 66%, 51%)',
                    foreground: 'hsl(0, 0%, 100%)',
                },
                accent: {
                    DEFAULT: 'hsl(146, 60%, 95%)',
                    foreground: 'hsl(146, 100%, 20%)',
                },
                destructive: {
                    DEFAULT: 'hsl(0, 84%, 60%)',
                    foreground: 'hsl(0, 0%, 98%)',
                },
                muted: {
                    DEFAULT: 'hsl(220, 14%, 96%)',
                    foreground: 'hsl(220, 8%, 46%)',
                },
                card: {
                    DEFAULT: 'hsl(0, 0%, 100%)',
                    foreground: 'hsl(220, 8%, 10%)',
                },
                popover: {
                    DEFAULT: 'hsl(0, 0%, 100%)',
                    foreground: 'hsl(220, 8%, 10%)',
                },
                background: 'hsl(210, 20%, 98%)',
                foreground: 'hsl(220, 8%, 10%)',
                border: 'hsl(220, 13%, 91%)',
                input: 'hsl(220, 13%, 91%)',
                ring: 'hsl(146, 100%, 28%)',
            },
            borderRadius: {
                lg: '0.75rem',
                md: '0.5rem',
                sm: '0.25rem',
            },
        },
    },
    plugins: [],
};

export default config;
