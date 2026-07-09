type Category = {
  name: string;
  description: string;
};

export function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="category-card">
      <div className="category-icon" aria-hidden="true">
        {category.name.slice(0, 1)}
      </div>
      <h3>{category.name}</h3>
      <p>{category.description}</p>
    </article>
  );
}
