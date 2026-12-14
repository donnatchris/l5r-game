import { Outlet, useLocation } from "react-router-dom";

export default function AuthLayout() {
  const { pathname, search } = useLocation();

  return (
    <div className="min-h-dvh bg-card lg:grid lg:grid-cols-[1.15fr_1fr]">
      <div
        aria-hidden="true"
        className="h-28 bg-primary bg-[url('/background-image-1.png')] bg-cover bg-center sm:h-40 lg:h-auto"
      />
      <div className="flex items-center justify-center px-6 py-10 sm:px-12 lg:py-16">
        <section className="w-full max-w-sm" aria-labelledby="auth-title">
          <p className="mb-6 font-accent text-lg text-primary">
            Test of the Jade Champion
          </p>
          <Outlet key={pathname + search} />
        </section>
      </div>
    </div>
  );
}
