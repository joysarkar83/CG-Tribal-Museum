import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';

export function NotFoundPage() {
  const bgUrl = buildCloudinaryUrl(ASSETS.others.backgroundYellowish.publicId, { preset: 'HERO' });

  return (
    <Layout
      backgroundStyle={{
        backgroundImage: `url("${bgUrl}")`,
        backgroundPosition: 'center',
        backgroundRepeat: 'repeat',
        backgroundSize: 'contain',
        backgroundAttachment: 'fixed',
      }}
    >
      <Seo
        title="Page Not Found | Chhattisgarh Tribal Museum"
        description="The requested page could not be found. Return to the Chhattisgarh Tribal Museum homepage."
        path="/404"
      />
      <main className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center px-4 pt-36 pb-16 text-center sm:px-6 sm:pt-44">
        <div className="w-full rounded-2xl bg-white/95 p-6 text-maroon shadow-[0px_0px_20px_1px_rgba(0,0,0,0.2)] sm:p-10">
          <p className="font-oswald text-5xl font-bold text-maroon sm:text-6xl">404</p>
          <h1 className="mt-4 font-playfair text-2xl font-bold text-maroon sm:text-3xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm text-neutral-700 sm:text-base">
            The exhibit or page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-maroon px-6 py-2.5 text-sm font-medium text-white transition-transform duration-200 hover:scale-105 sm:text-base"
            >
              Return Home
            </Link>
            <Link
              to="/tribal-gallery"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-maroon px-6 py-2.5 text-sm font-medium text-maroon transition-colors duration-200 hover:bg-maroon/10 sm:text-base"
            >
              Explore Galleries
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
