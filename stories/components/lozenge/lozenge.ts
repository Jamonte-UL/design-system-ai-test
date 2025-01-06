export interface LozengeProps {
    /**
     * theme string value?
     * */
    ultheme?: string;
    /**
     * Lozenge text
     */
    text?: string;
    /**
     * color string value?
     * */
    color?: string;
    /**
     * leftIcon boolean value?
     * */
    leftIcon?: boolean;
    /**
     * leftIcons string value?
     * */
    leftIcons?: string;
    /**
     * rightIcon boolean value?
     * */
    rightIcon?: boolean;
    /**
     * rightIcons string value?
     * */
    rightIcons?: string;
    /**
     * size string value?
     * */
    size?: string;
  }

  export interface lozengePropsWithVariations extends LozengeProps {
    /**
     * State variations for display
     */
    variations: LozengeProps[];
    /**
     * override properties
     */
    overrides: {
      property: string;
      value: string | boolean;
    }[];
  }


  export interface LozengeVariations extends LozengeProps {
    /**
     * Default lozenge variations
     */
    default: lozengePropsWithVariations;
    /**
     * Small lozenge variations
     */
    small: lozengePropsWithVariations;
  }
  