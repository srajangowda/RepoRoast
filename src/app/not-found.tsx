import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { UsernameInput } from "@/components/ui/UsernameInput";
import { isAppDemoMode } from "@/lib/analyzer";

export default function NotFoundPage() {
  const demoMode = isAppDemoMode();

  return (
    <PageShell demoMode={demoMode}>
      <section className="max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin py-space-3xl">
        <div className="rounded-[24px] bg-surface-container-lowest border border-border-ivory p-space-xl lg:p-space-2xl shadow-[4px_4px_0px_#08090B] space-y-space-lg max-w-3xl">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-error-container text-on-error-container font-code-sm text-code-sm font-semibold">
            HTTP 404 // ROUTE NOT FOUND
          </span>
          <h1 className="font-display-lg-mobile lg:font-display-xl text-display-lg-mobile lg:text-display-xl uppercase text-primary leading-none">
            404<span className="text-secondary-container">.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            That page doesn&apos;t exist. Drop a GitHub username below to start
            a fresh roast instead.
          </p>
          <UsernameInput />
          <div>
            <Button variant="outline" href="/">
              ← Return Home
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
