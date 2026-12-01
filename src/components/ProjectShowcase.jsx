
import React, { useState } from "react";

import WorkIntro from "./WorkIntro";
import ProjectCategoryTabs from "./ProjectCategTabs";
import ProjectFilters from "./ProjectFilt";
import ProjectCard from "./ProjectCard";

import {
  projectCategories,
  projectsData,
  districts,
  projectStatuses,
} from "../data/projectsData";

import styles from "../assets/css/ProjectShowcase.module.css";

const ProjectShowcase = () => {
  // Active category
  const [activeCategory, setActiveCategory] = useState("deposit");

  // Current dropdown selections
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // Filters applied after clicking Search
  const [appliedFilters, setAppliedFilters] = useState({
    district: "",
    status: "",
  });

  // Change category and clear previous filters
  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);

    setSelectedDistrict("");
    setSelectedStatus("");

    setAppliedFilters({
      district: "",
      status: "",
    });
  };

  // Apply filters
  const handleSearch = () => {
    setAppliedFilters({
      district: selectedDistrict,
      status: selectedStatus,
    });
  };

  // Reset filters
  const handleReset = () => {
    setSelectedDistrict("");
    setSelectedStatus("");

    setAppliedFilters({
      district: "",
      status: "",
    });
  };

  // First filter according to active category
  const categoryProjects = projectsData.filter(
    (project) => project.category === activeCategory
  );

  // Then apply district and status filters
  const filteredProjects = categoryProjects.filter((project) => {
    const districtMatch =
      !appliedFilters.district ||
      project.district === appliedFilters.district;

    const statusMatch =
      !appliedFilters.status ||
      project.status === appliedFilters.status;

    return districtMatch && statusMatch;
  });

  const activeCategoryInfo = projectCategories.find(
    (category) => category.id === activeCategory
  );

  return (
    <section className={styles.projectShowcase} id="projects">

      <div className={styles.showcaseContainer}>

        {/* Introduction */}
        <WorkIntro />

        {/* Category Selection */}
        <ProjectCategoryTabs
          categories={projectCategories}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        {/* Project Filters */}
        <ProjectFilters
          districts={districts}
          statuses={projectStatuses}
          selectedDistrict={selectedDistrict}
          selectedStatus={selectedStatus}
          onDistrictChange={setSelectedDistrict}
          onStatusChange={setSelectedStatus}
          onSearch={handleSearch}
          onReset={handleReset}
        />

        {/* Project Results */}
        <div className={styles.resultsHeader}>
          <div>
            <h3>{activeCategoryInfo?.label}</h3>
            <p>{activeCategoryInfo?.description}</p>
          </div>

          <span className={styles.resultsCount}>
            {filteredProjects.length} Projects
          </span>
        </div>

        {/* Cards */}
        {filteredProjects.length > 0 ? (
          <div className={styles.projectsGrid}>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        ) : (
          <div className={styles.noResults}>
            <h3>No Projects Found</h3>
            <p>
              No projects match your selected district and status.
              Please change the filters or reset your selection.
            </p>

            <button
              type="button"
              onClick={handleReset}
              className={styles.noResultsButton}
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default ProjectShowcase;
