import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";

import styles from "../assets/css/ProjectFilt.module.css";

const ProjectFilters = ({
  districts,
  statuses,
  selectedDistrict,
  selectedStatus,
  onDistrictChange,
  onStatusChange,
  onSearch,
  onReset,
}) => {
  return (
    <div className={styles.filterContainer}>
      <div className={styles.filterGroup}>

        <select
          className={styles.filterSelect}
          value={selectedDistrict}
          onChange={(e) => onDistrictChange(e.target.value)}
          aria-label="Select district"
        >
          <option value="">Select District</option>

          {districts.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>

        <select
          className={styles.filterSelect}
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          aria-label="Select project status"
        >
          <option value="">Select Status</option>

          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button
          type="button"
          className={styles.searchButton}
          onClick={onSearch}
        >
          <FontAwesomeIcon icon={faMagnifyingGlass} />
          <span>Search</span>
        </button>

        <button
          type="button"
          className={styles.resetButton}
          onClick={onReset}
        >
          <FontAwesomeIcon icon={faRotateLeft} />
          <span>Reset</span>
        </button>

      </div>
    </div>
  );
};

export default ProjectFilters;
