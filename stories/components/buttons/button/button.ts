export interface ButtonProps {
  /** 
   * theme string value?
   * */
  ultheme: string;
  /**
   * button type string value?
   */
  buttonType: string;
  /**
   * How large should the button be?
   */
  size?: 'small' | 'default';
  /**
   * Left button icon
   */
  leftIcon?: boolean;
  /**
   * leftIcons contents
   */
  leftIcons?: string;
  /**
   * Right button icon
   */
  rightIcon?: boolean;
  /**
   * rightIcons contents
   */
  rightIcons?: string;
  /**
   * Is the button label visible?
   */
  isLabelVisible?: boolean;
  /**
   * Button contents
   */
  label: string;
  /**
   * isDisabled boolean value?
   */
  isDisabled?: boolean;
  /**
   * rounded button?
   */
  isRounded?: boolean; 
  id: string;
}

  export interface ButtonVariationsOverrides {
    /**
     * State variations for display
     */
    variations: ButtonProps[];
    /**
     * override properties
     */
    overrides: {
      property: string;
      value: string | boolean;
    }[];
  }
