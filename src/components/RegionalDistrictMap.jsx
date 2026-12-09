import { useEffect, useMemo, useRef, useState } from "react";
import styles from "../assets/css/RegionalDistrictMap.module.css";
import { districtAssignments, regionalOffices } from "../data/regionalOfficeData";

const mapAssetUrl = "/images/blank-map-of-madhya-pradesh-labels.svg";

function findDistrictPath(svg, paths, label) {
  const bounds = label.getBBox();
  const point = svg.createSVGPoint();
  point.x = bounds.x + bounds.width / 2;
  point.y = bounds.y + bounds.height / 2;

  const containingPath = paths.find((path) => path.isPointInFill(point));
  if (containingPath) return containingPath;

  for (let radius = 1; radius <= 14; radius += 1) {
    for (let x = -radius; x <= radius; x += 1) {
      for (let y = -radius; y <= radius; y += 1) {
        if (Math.max(Math.abs(x), Math.abs(y)) !== radius) continue;
        point.x = bounds.x + bounds.width / 2 + x;
        point.y = bounds.y + bounds.height / 2 + y;
        const nearbyPath = paths.find((path) => path.isPointInFill(point));
        if (nearbyPath) return nearbyPath;
      }
    }
  }

  return null;
}

function RegionalDistrictMap() {
  const mapRef = useRef(null);
  const [mapMarkup, setMapMarkup] = useState("");
  const [mapError, setMapError] = useState("");
  const [mapIssues, setMapIssues] = useState([]);
  const [activeDistrict, setActiveDistrict] = useState(null);
  const officesById = useMemo(
    () => Object.fromEntries(regionalOffices.map((office) => [office.id, office])),
    [],
  );

  useEffect(() => {
    const controller = new AbortController();

    fetch(mapAssetUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Map request failed with status ${response.status}`);
        }
        return response.text();
      })
      .then((markup) => setMapMarkup(markup.replace(/<\?xml[^?]*\?>\s*/, "")))
      .catch((error) => {
        if (error.name === "AbortError") return;
        console.error("Unable to load the Madhya Pradesh district map.", error);
        setMapError("The district map could not be loaded. Please try again later.");
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!mapMarkup) return;
    const svg = mapRef.current?.querySelector("svg");
    if (!svg) return;

    const paths = [...svg.querySelectorAll("#bm-countries > path")];
    const labels = [...svg.querySelectorAll("#bm-labels text")];
    const districtNames = new Set(
      labels
        .map((label) => label.textContent.trim())
        .filter((name) => name && name !== "blankmapof.com"),
    );
    const processedDistricts = new Set();
    const unmatchedDistricts = [];

    labels.forEach((label) => {
      const districtName = label.textContent.trim();
      const officeId = districtAssignments[districtName];
      if (!officeId || processedDistricts.has(districtName)) return;

      processedDistricts.add(districtName);
      const path = findDistrictPath(svg, paths, label);
      const office = officesById[officeId];
      if (!path) {
        unmatchedDistricts.push(districtName);
        return;
      }

      path.dataset.district = districtName;
      path.style.fill = office.color;
      path.style.cursor = "pointer";
      path.style.transition = "filter 160ms ease";
      path.setAttribute("tabindex", "0");
      path.setAttribute("role", "img");
      path.setAttribute("aria-label", `${districtName} — ${office.name}`);

      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = `${districtName} — ${office.name}`;
      path.appendChild(title);
    });

    const missingLabels = Object.keys(districtAssignments).filter((name) => !districtNames.has(name));
    const unassignedLabels = [...districtNames].filter((name) => !districtAssignments[name]);
    const issues = [...new Set([...unmatchedDistricts, ...missingLabels, ...unassignedLabels])];
    setMapIssues(issues);
    if (issues.length > 0) {
      console.error("District map matching is incomplete.", issues);
    }
  }, [mapMarkup, officesById]);

  function showDistrict(event) {
    const path = event.target.closest("path[data-district]");
    if (!path) {
      setActiveDistrict(null);
      return;
    }

    const office = officesById[districtAssignments[path.dataset.district]];
    const bounds = mapRef.current.getBoundingClientRect();
    const isFocus = event.type === "focus";
    setActiveDistrict({
      name: path.dataset.district,
      office: office.name,
      color: office.color,
      x: isFocus ? 8 : Math.min(event.clientX - bounds.left + 12, bounds.width - 190),
      y: isFocus ? 8 : Math.max(event.clientY - bounds.top + 12, 8),
    });
  }

  return (
    <div
      className={styles.mapFrame}
      ref={mapRef}
      onPointerMove={showDistrict}
      onPointerLeave={() => setActiveDistrict(null)}
      onFocusCapture={showDistrict}
      onBlurCapture={() => setActiveDistrict(null)}
    >
      {mapError ? (
        <p className={styles.mapMessage} role="alert">{mapError}</p>
      ) : mapMarkup ? (
        <div className={styles.mapGraphic} dangerouslySetInnerHTML={{ __html: mapMarkup }} />
      ) : (
        <p className={styles.mapMessage} aria-live="polite">Loading district map...</p>
      )}
      {mapIssues.length > 0 && (
        <p className={styles.mapWarning} role="alert">
          Some district labels or map areas could not be matched: {mapIssues.join(", ")}.
        </p>
      )}
      {activeDistrict && (
        <div
          className={styles.tooltip}
          style={{ left: activeDistrict.x, top: activeDistrict.y, borderColor: activeDistrict.color }}
          role="status"
        >
          <strong>{activeDistrict.name}</strong>
          <span lang="hi">{activeDistrict.office}</span>
        </div>
      )}
    </div>
  );
}

export default RegionalDistrictMap;
