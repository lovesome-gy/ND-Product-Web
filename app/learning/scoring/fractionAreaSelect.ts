import type {
  FractionAreaSelectInput,
  FractionAreaSelectOptions,
  ScoreResult,
  ValidationResult,
} from "../contracts";

const normalizeSelection = (regionIds: readonly string[]): readonly string[] =>
  [...new Set(regionIds)].sort();

const sameSelection = (
  selectedRegionIds: readonly string[],
  correctRegionIds: readonly string[],
): boolean => {
  if (selectedRegionIds.length !== correctRegionIds.length) {
    return false;
  }

  return selectedRegionIds.every((regionId, index) => regionId === correctRegionIds[index]);
};

export function validateFractionAreaSelect(
  options: FractionAreaSelectOptions,
  input: FractionAreaSelectInput,
): ValidationResult {
  const selectedRegionIds = normalizeSelection(input.regionIds);

  if (selectedRegionIds.length === 0) {
    return {
      status: "empty",
      message: "No region selected.",
      invalidRegionIds: [],
    };
  }

  const validRegionIds = new Set<string>(options.regions.map((region) => region.id));
  const invalidRegionIds = selectedRegionIds.filter((regionId) => !validRegionIds.has(regionId));

  if (invalidRegionIds.length > 0) {
    return {
      status: "invalid",
      message: "Selection contains unknown regions.",
      invalidRegionIds,
    };
  }

  const isCorrect = options.correctSelections.some((correctSelection) =>
    sameSelection(selectedRegionIds, normalizeSelection(correctSelection)),
  );

  return {
    status: isCorrect ? "correct" : "incorrect",
    message: isCorrect ? "Correct one-third selection." : "Selection is not exactly one third.",
    invalidRegionIds: [],
  };
}

export function scoreFractionAreaSelect(
  options: FractionAreaSelectOptions,
  input: FractionAreaSelectInput,
): ScoreResult {
  const result = validateFractionAreaSelect(options, input);

  return {
    ...result,
    earned: result.status === "correct" ? 1 : 0,
    total: 1,
  };
}
