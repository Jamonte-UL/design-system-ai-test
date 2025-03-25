export interface RadioButtonProps {
  /**
   * theme string value?
   * */
  ultheme: string;
  /**
   * Radio button label
   */
  label: string;
  /**
   * Radio button group label
   */
  groupLabel: string;
  /**
   * Is the button disabled?
   */
  isGroupDisabled: boolean;
  /**
   * Helper text, or empty if none
   */
  showHelperField: boolean;
  /**
   * Is the button selected?
   */
  isSelected: string;
  /**
   * Is the button disabled?
   */
  isDisabled: string[];
}
