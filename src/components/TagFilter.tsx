import { TAGS } from '../utils/tags';

interface TagFilterProps {
  activeTag: string;
  onSelect: (tag: string) => void;
}

export default function TagFilter({ activeTag, onSelect }: TagFilterProps) {
  return (
    <div className="tags-row">
      {TAGS.map((tag) => (
        <button
          key={tag.key}
          className={`tag-filter${activeTag === tag.key ? ' active' : ''}`}
          onClick={() => onSelect(tag.key)}
        >
          {tag.label}
        </button>
      ))}
    </div>
  );
}
