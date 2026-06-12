"use client";

import type {
  FractionAreaRegion,
  FractionAreaSelectInput,
  FractionAreaSelectOptions,
  RegionId,
} from "../contracts";
import styles from "./LessonExperience.module.css";

type FractionAreaSelectWidgetProps = {
  readonly options: FractionAreaSelectOptions;
  readonly value: FractionAreaSelectInput | undefined;
  readonly isSubmittedCorrect: boolean;
  readonly onChange: (nextInput: FractionAreaSelectInput) => void;
};

const selectedInput = (
  value: FractionAreaSelectInput | undefined,
  regionId: RegionId,
): boolean => value?.regionIds.includes(regionId) ?? false;

const toggleRegion = (
  value: FractionAreaSelectInput | undefined,
  regionId: RegionId,
): FractionAreaSelectInput => {
  const currentRegionIds = value?.regionIds ?? [];
  const nextRegionIds = currentRegionIds.includes(regionId)
    ? currentRegionIds.filter((selectedRegionId) => selectedRegionId !== regionId)
    : [...currentRegionIds, regionId];

  return {
    kind: "fraction-area-select",
    regionIds: nextRegionIds,
  };
};

const renderRegionShape = (region: FractionAreaRegion, isSelected: boolean) => {
  const className = isSelected ? styles.selectedRegion : styles.region;

  switch (region.shape.kind) {
    case "rect":
      return (
        <rect
          className={className}
          height={region.shape.height}
          width={region.shape.width}
          x={region.shape.x}
          y={region.shape.y}
        />
      );
    case "polygon":
      return <polygon className={className} points={region.shape.points.join(" ")} />;
    default: {
      const exhaustive: never = region.shape;
      return exhaustive;
    }
  }
};

export function FractionAreaSelectWidget({
  options,
  value,
  isSubmittedCorrect,
  onChange,
}: FractionAreaSelectWidgetProps) {
  return (
    <div
      className={`${styles.fractionFrame} ${isSubmittedCorrect ? styles.correctFrame : ""}`}
      data-testid="fraction-area-widget"
    >
      <svg
        aria-label="Color one third of the shape"
        className={styles.fractionSvg}
        role="group"
        viewBox={options.viewBox}
      >
        {options.regions.map((region) => {
          const isSelected = selectedInput(value, region.id);

          return (
            <g
              aria-label={region.label}
              aria-pressed={isSelected}
              data-region-id={region.id}
              key={region.id}
              onClick={() => onChange(toggleRegion(value, region.id))}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onChange(toggleRegion(value, region.id));
                }
              }}
              role="button"
              tabIndex={0}
            >
              {renderRegionShape(region, isSelected)}
            </g>
          );
        })}
        <rect className={styles.partitionLine} height="300" width="300" x="0" y="0" />
        <line className={styles.partitionLine} x1="100" x2="100" y1="0" y2="300" />
        <line className={styles.partitionLine} x1="200" x2="200" y1="0" y2="300" />
        <line className={styles.partitionLine} x1="100" x2="300" y1="150" y2="150" />
        <line className={styles.partitionLine} x1="200" x2="300" y1="0" y2="150" />
        <line className={styles.partitionLine} x1="200" x2="300" y1="300" y2="150" />
      </svg>
    </div>
  );
}
