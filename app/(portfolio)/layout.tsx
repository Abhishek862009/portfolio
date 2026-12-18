import fs from 'node:fs';
import path from 'node:path';

import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';

// The founder's own pages (about/founder, apps, projects) keep the portfolio navbar and footer.
export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  // The Resume link appears by itself once public/resume.pdf exists.
  const hasResume = fs.existsSync(path.join(process.cwd(), 'public', 'resume.pdf'));
  return (
    <>
      <Navbar hasResume={hasResume} />
      <main>{children}</main>
      <Footer />
    </>
  );
}
