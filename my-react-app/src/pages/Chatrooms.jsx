import { chatrooms, categories } from "../data/chatrooms";
import { useFilter } from "../hooks/useFilter";
import { Header } from "../components/Header";
import { SearchBar } from "../components/SearchBar";
import { CategoryFilter } from "../components/CategoryFilter";
import { RoomGrid } from "../components/RoomGrid";

export default function App() {
  const { query, setQuery, activeCategory, setActiveCategory, filtered } =
    useFilter(chatrooms);

  return (
    <div
      className="min-h-screen"
      style={{ background: "rgb(15, 23, 32)" }}
    >
      {/* Subtle background grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,200,150,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,200,150,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Top accent line */}
      <div
        className="fixed top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgb(0,200,150), rgb(100,255,218), transparent)",
        }}
      />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col gap-8">
          <Header
            totalRooms={chatrooms.length}
            visibleRooms={filtered.length}
          />

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="w-full sm:max-w-sm">
              <SearchBar query={query} onChange={setQuery} />
            </div>
            <CategoryFilter
              categories={categories}
              active={activeCategory}
              onChange={setActiveCategory}
            />
          </div>

          {/* Divider */}
          <div
            className="h-px w-full"
            style={{ background: "rgba(0,200,150,0.1)" }}
          />

          <RoomGrid rooms={filtered} />
        </div>
      </main>
    </div>
  );
}