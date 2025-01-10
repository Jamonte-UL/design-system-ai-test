import { EInputState } from "../../common/enums";

export interface MultiLineInputProps {
  /**
   * theme string value?
   * */
  ultheme: string;
  /**
   * placeholder text
   **/
  placeholderText: string;
  /**
   * label text
   **/
  labelText: string;
  /**
   * width of parent
   **/
  parentWidth?: number;
  /**
   * is disabled
   **/
  isDisabled?: boolean;
  /**
   * focus state active
   */
  isFocusState?: boolean;
  /**
   * show helper text
   */
  showHelperText: boolean;
  /**
   * input state
   **/
  inputState: EInputState;
  /**
   * Show character counter
   */
  showCharacterCounter?: boolean;
}

export interface MultiLineInputPropsWithVariations extends MultiLineInputProps {
  /**
   * State variations for display
   */
  variations?: MultiLineInputProps[];
  /**
   * override properties
   */
  overrides?: {
    property: string;
    value: String;
  }[];
}
