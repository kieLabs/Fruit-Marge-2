import './globals.css';

export const metadata = {
  title: 'Fruit Merge 2 | GAMERKie',
  description: 'A smooth, physics-based fruit merge puzzle game.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
