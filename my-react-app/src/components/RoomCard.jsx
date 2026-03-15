const categoryColors = {
  Community: "rgba(0,200,150,0.15)",
  Tech: "rgba(100,255,218,0.12)",
  Design: "rgba(0,121,107,0.25)",
  Product: "rgba(224,247,242,0.08)",
};

const categoryTextColors = {
  Community: "rgb(0, 200, 150)",
  Tech: "rgb(100, 255, 218)",
  Design: "rgb(0, 200, 150)",
  Product: "rgb(224, 247, 242)",
};

export function RoomCard({ room }) {
  return (
    <article
      className="group relative flex flex-col gap-4 p-5 sm:p-6 rounded-2xl cursor-pointer transition-all duration-300"
      style={{
        background: "rgba(0,200,150,0.04)",
        border: "1px solid rgba(0,200,150,0.12)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(0,200,150,0.08)";
        e.currentTarget.style.border = "1px solid rgba(0,200,150,0.3)";
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,200,150,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(0,200,150,0.04)";
        e.currentTarget.style.border = "1px solid rgba(0,200,150,0.12)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {/* Avatar / Icon */}
          <div
            className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-base font-bold"
            style={{
              background: categoryColors[room.category] || "rgba(0,200,150,0.1)",
              color: categoryTextColors[room.category] || "rgb(0,200,150)",
              border: "1px solid rgba(0,200,150,0.15)",
            }}
          >
            {room.name.charAt(0)}
          </div>

          <div className="min-w-0">
            <h3
              className="text-sm sm:text-base font-semibold truncate leading-tight"
              style={{ color: "rgb(224, 247, 242)" }}
            >
              {room.name}
            </h3>
            <span
              className="text-xs font-medium"
              style={{ color: "rgb(0, 121, 107)" }}
            >
              {room.category}
            </span>
          </div>
        </div>

        {/* Status + Unread */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <div className="flex items-center gap-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: room.active ? "rgb(0, 200, 150)" : "rgba(224,247,242,0.2)",
                boxShadow: room.active ? "0 0 6px rgb(0,200,150)" : "none",
              }}
            />
            <span
              className="text-xs font-medium"
              style={{
                color: room.active
                  ? "rgb(0, 200, 150)"
                  : "rgba(224,247,242,0.35)",
              }}
            >
              {room.active ? "Live" : "Quiet"}
            </span>
          </div>
          {room.unread > 0 && (
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{
                background: "rgb(0, 200, 150)",
                color: "rgb(15, 23, 32)",
              }}
            >
              {room.unread}
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <p
        className="text-sm leading-relaxed line-clamp-2"
        style={{ color: "rgba(224,247,242,0.6)" }}
      >
        {room.description}
      </p>

      {/* Footer */}
      <div
        className="flex items-center justify-between pt-3"
        style={{ borderTop: "1px solid rgba(0,200,150,0.08)" }}
      >
        <div className="flex items-center gap-1.5">
          <svg
            className="w-3.5 h-3.5"
            style={{ color: "rgba(100,255,218,0.5)" }}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span
            className="text-xs font-medium"
            style={{ color: "rgba(100,255,218,0.5)" }}
          >
            {room.members.toLocaleString()}
          </span>
        </div>
        <span
          className="text-xs"
          style={{ color: "rgba(224,247,242,0.3)" }}
        >
          {room.lastActivity}
        </span>
      </div>
    </article>
  );
}