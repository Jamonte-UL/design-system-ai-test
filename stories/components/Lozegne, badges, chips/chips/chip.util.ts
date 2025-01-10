import { ChipOverrides, ChipProps } from './chips';

export const variationRenderer = (
  variations: ChipProps[],
  overrides: ChipOverrides[],
  chipRenderer: (variation: ChipProps) => string
) =>
  variations.map((variation: ChipProps) => {
    let tempVariation = Object.assign({}, variation);
    overrides?.forEach((override: any) => {
      tempVariation[override.property] = override.value;
    });
    return chipRenderer(tempVariation);
  });
