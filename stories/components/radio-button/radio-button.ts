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
  isDisabled: boolean;
  /**
   * Should the helper field be visible?
   */
  showHelperField?: boolean;
  /**
   * Is the button selected?
   */
  isSelected: boolean;
}
