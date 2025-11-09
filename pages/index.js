import Head from 'next/head';
import MatchOverview from '../components/MatchOverview';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Premier League Analytics</title>
      </Head>
      <main className="min-h-screen bg-[#38003C] text-white p-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-[#00FF85]">
          Premier League 2025/26 Analytics Dashboard
        </h1>
        <MatchOverview />
      </main>
    </div>
  );
}