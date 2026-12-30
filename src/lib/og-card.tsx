export function OgCard({
  eyebrow,
  title,
  description,
  tags,
}: {
  eyebrow: string;
  title: string;
  description: string;
  tags?: readonly string[];
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0c0d0f",
        color: "#f5f5f5",
        padding: "70px 78px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 23,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: "#8a9bf2",
        }}
      >
        <span>{eyebrow}</span>
        <span style={{ color: "#9a9ca8", fontSize: 20, letterSpacing: 1 }}>
          criptichood.com
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: -2.5,
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 29,
            color: "#b8bac4",
            lineHeight: 1.4,
            maxWidth: 1000,
          }}
        >
          {description}
        </div>
        {tags && tags.length > 0 ? (
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid #2a2d3a",
                  background: "#15171c",
                  color: "#c7c9d3",
                  fontSize: 20,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 22,
          color: "#9a9ca8",
        }}
      >
        <span>Emmanuel Galadima</span>
        <span style={{ color: "#8a9bf2" }}>
          Software Engineer · Applied AI
        </span>
      </div>
    </div>
  );
}
