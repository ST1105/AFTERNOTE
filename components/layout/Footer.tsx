import { Container } from "@/components/ui/Container";
import { SITE_NAME, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-neutral-800 py-12 text-white">
      <Container>
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div>
            <p className="text-lg font-bold">{SITE_NAME}</p>
            <p className="mt-1 text-sm text-neutral-400">
              買った時の気持ちが振り返られるノート
            </p>
          </div>

          <nav>
            <ul className="flex flex-wrap justify-center gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-primary hover:underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-neutral-700 pt-8 text-center">
          <p className="text-sm text-neutral-500">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
