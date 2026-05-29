import Link from 'next/link';
import { Code2, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const quickLinks = [
  { href: '/challenges', label: 'Challenges' },
  { href: '/contests', label: 'Contests' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const socialLinks = [
  { href: '#', label: 'GitHub', icon: Github },
  { href: '#', label: 'Twitter', icon: Twitter },
  { href: '#', label: 'LinkedIn', icon: Linkedin },
  { href: '#', label: 'Email', icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Code2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">CodeHire</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              A comprehensive platform for technical hiring. Solve challenges, compete in contests, and showcase your coding skills to top employers.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              For Companies
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/company"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Recruiter Portal
                </Link>
              </li>
              <li>
                <Link
                  href="/company/assessments"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Create Assessments
                </Link>
              </li>
              <li>
                <Link
                  href="/company/interviews"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Schedule Interviews
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  aria-label={link.label}
                >
                  <link.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Subscribe to our newsletter for updates and tips.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CodeHire. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
