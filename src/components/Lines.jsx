export default function Lines({ as: Tag = "h2", className = "", id, lines }) {
  return (
    <Tag className={`lines ${className}`.trim()} id={id}>
      {lines.map((line, index) => {
        const item = typeof line === "string" ? { text: line } : line;
        const classes = ["line-inner", item.italic ? "is-italic" : "", item.accent ? "is-accent" : ""]
          .filter(Boolean)
          .join(" ");
        return (
          <span className="line" key={`${item.text}-${index}`}>
            <span className={classes}>{item.text}</span>
          </span>
        );
      })}
    </Tag>
  );
}
