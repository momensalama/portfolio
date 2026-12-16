type TechListProps = {
  title: string;
  items: readonly string[];
};

export function TechList({ title, items }: TechListProps) {
  return (
    <ul className="tech-list" role="list" aria-label={`Tools and techniques for ${title}`}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
