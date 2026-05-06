import Script from 'next/script';
import './globals.css';

export const metadata = {
  title: 'GlobalArts',
  description: 'GlobalArts — a sample site with the Zingbizz support chatbot.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://zingbizz-support-bot.vercel.app/widget.js"
          data-chatbot-id="27c1ae87-225e-4efe-9d54-35599e33ea31"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
