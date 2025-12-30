import { RecentGenerations } from "../components/recent/RecentGeneration";

export default function LikedPage() {
  return (
    <div className="min-h-screen overflow-y-auto bg-[#030303] flex flex-col items-center px-[5%] py-[6%]">
      <h2>Liked Page</h2>

      {/* Recent Generations Section */}
      <div className="w-full max-w-3xl pt-12">
        <RecentGenerations />
      </div>
    </div>
  );
}
