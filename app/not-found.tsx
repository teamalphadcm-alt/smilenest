import { Button } from "@/components/site";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-5 pt-32 text-center">
      <div>
        <p className="font-serif text-[120px] leading-none text-brand-dark md:text-[180px]">404</p>
        <h1 className="mt-4 font-serif text-4xl text-ink">This page went missing</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex justify-center">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </section>
  );
}
