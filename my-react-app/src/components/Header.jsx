export function Header({ totalRooms, visibleRooms }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: "rgb(0, 200, 150)",
              boxShadow: "0 0 8px rgb(0,200,150)",
            }}
          />
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "rgb(0, 200, 150)" }}
          >
            Workspace
          </span>
        </div>
        <h1
          className="text-2xl sm:text-3xl font-bold tracking-tight"
          style={{ color: "rgb(224, 247, 242)" }}
        >
          Chat Rooms
        </h1>
      </div>
      <p
        className="text-sm font-medium pb-1"
        style={{ color: "rgba(100,255,218,0.45)" }}
      >
        {visibleRooms} of {totalRooms} rooms
      </p>
    </header>
  );
}