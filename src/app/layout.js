import "./globals.css";

export const metadata = {
  title: {
    default: "JuiceTech | Daily Cold-Pressed Fruit Juice Subscriptions",
    template: "%s | JuiceTech",
  },
  description:
    "Fresh cold-pressed fruit juices delivered daily to your doorstep. Plan your weekly juices, pause anytime, and manage your digital wallet with JuiceTech.",
  keywords: [
    "JuiceTech",
    "fruit juice subscription",
    "cold-pressed juice",
    "daily juice delivery",
    "healthy juice India",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="day" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('juicetech_theme')||'day';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
