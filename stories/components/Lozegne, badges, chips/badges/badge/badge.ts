export interface BadgeProps {
  ultheme: string;
  label?: string;
  color: string;
  size?: string;
  text?: string;
}

export interface BadgeVariationsOverrides {
  /**
   * State variations for display
   */
  variations: BadgeProps[];
  /**
   * override properties
   */
  overrides: {
    property: string;
    value: string | boolean;
  }[];
}

export interface BadgesVariations extends BadgeProps {
  /**
   * Default variations
   */
  default: BadgeVariationsOverrides;
  /**
   * Small variations
   */
  small: BadgeVariationsOverrides;
}
