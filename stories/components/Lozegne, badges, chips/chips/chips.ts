export interface ChipProps {
    ultheme?: string;
    text?: string;
    color?: string;
    size?: string;
    hasIcon?: boolean;
    dismisable?: boolean;
    hasAvatar?: boolean;
    state?: string;
    iconLeft?: string;
    avatarLabel?: string;
    iconRight?: string;
    id?: string;
  }
  
  export interface ChipVariationsOverrides {
    /**
     * State variations for display
     */
    variations: ChipProps[];
    /**
     * override properties
     */
    overrides: {
      property: string;
      value: string | boolean;
    }[];
  }

  export interface ChipOverrides {
    property: string;
    value: string | boolean;
  }
  
  export interface ChipVariations extends ChipProps {
    /**
     * Default variations
     */
    default: ChipVariationsOverrides;
    /**
     * Small variations
     */
    small: ChipVariationsOverrides;
  }
  