import { Button } from '@/components/elements/button/button';
import { Heading } from '@/components/elements/heading/heading';
import { Paragraph } from '@/components/elements/paragraph/paragraph';
import { RevealOnScroll } from '@/components/elements/reveal-on-scroll/reveal-on-scroll';
import { BaseLayout } from '@/components/templates/base-layout/base-layout';

export default function NotFound() {
  return (
    <BaseLayout>
      <main className="flex flex-1 items-center justify-center bg-secondary-light">
        <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-6 py-12 text-center">
          <RevealOnScroll variant="fade-up" delay={0.1}>
            <Heading as="h1" size="xl" color="primary" centered>
              404 – Page Not Found
            </Heading>
          </RevealOnScroll>
          <RevealOnScroll variant="fade-up" delay={0.2}>
            <Paragraph size="l" color="gray-600">
              Sorry, the page you are looking for does not exist or has been moved.
            </Paragraph>
          </RevealOnScroll>
          <RevealOnScroll variant="fade-up" delay={0.4}>
            <Button label="Go back home" href="/" fullWidth variant="primary" size="md" />
          </RevealOnScroll>
        </div>
      </main>
    </BaseLayout>
  );
}
