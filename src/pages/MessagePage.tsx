import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { LeaderMessageCard } from '../components/messages/LeaderMessageCard';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';
import { LEADER_MESSAGES } from '../data/messages';

export function MessagePage() {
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
      footerClassName="mt-12"
    >
      <Seo
        title="Messages from Our Leaders | Chhattisgarh Tribal & Freedom Fighters Museum"
        description="Read official messages from national and state leaders celebrating the Chhattisgarh Tribal Museum and Shaheed Veer Narayan Singh Memorial."
        path="/message"
        imagePublicId={ASSETS.logos.president.publicId}
      />
      <main className="mx-auto h-auto w-[70vw] gap-8 pt-[35vh] max-[1200px]:w-[80vw] max-[1200px]:pt-[30vh] max-[1000px]:w-[92vw] max-[600px]:pt-[24vh]">
        <h1 className="mb-8 text-center font-playfair text-4xl font-extrabold text-maroon max-[1000px]:text-[1.75rem] max-[500px]:text-xl">
          Messages from Our Leaders
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-8 max-[600px]:gap-5">
          {LEADER_MESSAGES.map((msg) => (
            <LeaderMessageCard key={msg.name} message={msg} />
          ))}
        </div>
      </main>
    </Layout>
  );
}
