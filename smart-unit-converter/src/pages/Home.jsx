import Header from "../components/Header";
import CategoryCard from "../components/CategoryCard";
import { categories } from "../data/categories";

function Home() {
  return (
    <div className="app">
      <Header />

      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          icon={category.icon}
          name={category.name}
        />
      ))}
    </div>
  );
}

export default Home;