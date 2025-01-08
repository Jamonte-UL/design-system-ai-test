import { BadgeProps, BadgeVariationsOverrides } from './badge';

export const variationRenderer = (
  values: BadgeVariationsOverrides,
  badgesIconsRenderer: (variation: BadgeProps) => string
) =>
  values.variations.map((variation: BadgeProps) => {
    let tempVariation = Object.assign({}, variation);
    values.overrides?.forEach((override: any) => {
      tempVariation[override.property] = override.value;
    });
    return badgesIconsRenderer(tempVariation);
  });
