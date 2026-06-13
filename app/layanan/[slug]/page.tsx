import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceItems } from "@/data/services";

type ServiceDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return serviceItems.map((item) => ({
    slug: item.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;

  const service = serviceItems.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(
    `Halo Gilar Garage, saya ingin booking layanan ${service.name}.`,
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-8 text-white sm:px-6 sm:py-10">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />
      <div className="absolute right-0 top-24 -z-10 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl sm:h-72 sm:w-72" />
      <div className="absolute bottom-10 left-0 -z-10 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl sm:h-72 sm:w-72" />

      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex rounded-full border border-blue-500/40 bg-slate-900 px-4 py-2 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10 sm:px-5"
        >
          ← Kembali ke beranda
        </Link>

        <section className="mt-8 overflow-hidden rounded-3xl border border-blue-500/20 bg-slate-900 shadow-lg shadow-blue-950/30 sm:mt-10">
          <div
            className="relative flex min-h-64 items-end bg-cover bg-center sm:min-h-96"
            style={{
              backgroundImage: `linear-gradient(to top, rgba(2, 6, 23, 0.96), rgba(15, 23, 42, 0.2)), url('${service.image}')`,
            }}
          >
            <div className="p-5 sm:p-8">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/20 text-4xl ring-1 ring-blue-400/30 backdrop-blur">
                {service.icon}
              </div>

              <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                Detail layanan
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-8 md:p-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400 sm:text-sm">
              {service.category}
            </p>

            <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              {service.name}
            </h1>

            <p className="mt-5 text-xl font-bold text-blue-300 sm:text-2xl">
              Mulai Rp {service.price.toLocaleString("id-ID")}
            </p>

            <p className="mt-6 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              {service.detail}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={`https://wa.me/6282250526055?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-blue-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-blue-500 sm:flex-1"
              >
                Booking via WhatsApp
              </a>

              <Link
                href="/#layanan"
                className="rounded-full border border-blue-500 px-6 py-3 text-center font-semibold text-blue-300 transition hover:bg-blue-500/10 sm:flex-1"
              >
                Lihat layanan lain
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}