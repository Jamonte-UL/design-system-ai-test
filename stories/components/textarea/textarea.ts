import { EInputState } from '../../common/enums';

export interface TextareaProps {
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

export interface TextareaPropsWithVariations extends TextareaProps {
  /**
   * State variations for display
   */
  variations?: TextareaProps[];
  /**
   * override properties
   */
  overrides?: {
    property: string;
    value: String;
  }[];
}
