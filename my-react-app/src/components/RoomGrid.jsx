import { RoomCard } from "./RoomCard";

export function RoomGrid({ rooms }) {
  if (rooms.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-24 gap-4"
        style={{ color: "rgba(224,247,242,0.3)" }}
      >
        <svg
          className="w-12 h-12 opacity-30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <p className="text-sm font-medium">No rooms match your search.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {rooms.map((room) => (
        <RoomCard key={room.id} room={room} />
      ))}
    </div>
  );
}