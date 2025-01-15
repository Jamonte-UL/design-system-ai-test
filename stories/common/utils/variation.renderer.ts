export const variationRenderer = (
  variations: any[],
  overrides: any[],
  renderer: (variation: any) => string
) =>
  variations.map((variation: any) => {
    let tempVariation = Object.assign({}, variation);
    overrides?.forEach((override: any | unknown) => {
      tempVariation[override.property] = override.value;
    });
    return renderer(tempVariation);
  });
