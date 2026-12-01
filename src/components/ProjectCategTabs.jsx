import styles from "../assets/css/ProjectCategTabs.module.css";

const ProjectCategoryTabs = ({
  categories,
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <div className={styles.categoryTabs}>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={`${styles.categoryButton} ${
            activeCategory === category.id ? styles.active : ""
          }`}
          onClick={() => onCategoryChange(category.id)}
          aria-pressed={activeCategory === category.id}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default ProjectCategoryTabs;
