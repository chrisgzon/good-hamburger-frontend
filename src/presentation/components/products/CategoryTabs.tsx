import { CategoryId } from "domain/enums/Category";
import "./CategoryTabs.scss";

interface CategoryTabsProps {
  active: CategoryId;
  onChange: (category: CategoryId) => void;
}

const TABS: { id: CategoryId; label: string }[] = [
  { id: CategoryId.Sandwiches, label: "Sandwiches" },
  { id: CategoryId.Extras, label: "Extras" },
];

export function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="category-tabs" role="tablist" aria-label="Menu categories">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          className={`category-tabs__tab${active === tab.id ? " category-tabs__tab--active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
