import { Footer } from '@/components/modules/footer/footer';
import { Header } from '@/components/modules/header/header';

interface BaseLayoutProps {
  children: React.ReactNode;
}

/**
 * Provides the basic page structure with a header and footer.
 *
 * @remarks
 * The direct child of this component should be a `<main>` element to ensure
 * semantic correctness and proper page layout.
 *
 * @param {BaseLayoutProps} props - The props for the component.
 * @returns {React.ReactElement} The rendered base layout.
 */
export function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
