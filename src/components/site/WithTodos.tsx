/** Renders text, turning any "[TODO: …]" into a visibly marked placeholder. */
export function WithTodos({ text }: { text: string }) {
  const parts = text.split(/(\[TODO:[^\]]*\])/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("[TODO:") ? (
          <mark className="todo" key={index}>
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
