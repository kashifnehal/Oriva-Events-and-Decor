"use client";

interface CategoryFilterProps {
  categories: Array<{
    id: string;
    name: string;
    slug: string;
  }>;
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
}

export function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-md pb-lg border-b border-neutral-200">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.slug)}
          className={`px-lg py-sm rounded-full font-medium transition-all duration-300 ${
            activeCategory === category.slug
              ? "bg-secondary-500 text-white shadow-lg"
              : "bg-neutral-100 text-text-dark hover:bg-neutral-200"
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
