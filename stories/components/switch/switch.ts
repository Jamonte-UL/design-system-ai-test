export interface SwitchProps {
  /**
   * theme string value?
   * */
  ultheme: string;
  /**
   * theme string value?
   * */
  switchSize: string;
  /**
   * label text
   **/
  labelText: string;
  /**
   * focus state active
   */
  isFocused?: boolean;
  /**
   * is switch ON
   */
  isSwitchOn?: boolean;
  /**
   * is disabled
   */
  isDisabled?: boolean;
}

export interface SwitchPropsWithVariations extends SwitchProps {
  /**
   * State variations for display
   */
  variations?: SwitchProps[];
  /**
   * override properties
   */
  overrides?: {
    property: string;
    value: String;
  }[];
}
