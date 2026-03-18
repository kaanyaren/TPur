import Layout from '@/components/Layout';
import GameContainer from '@/components/GameContainer';

export default function Home() {
  return (
    <Layout>
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <GameContainer />
      </div>
    </Layout>
  );
}