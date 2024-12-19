export enum EInputState {
  Pristine = 'pristine',
  Error = 'error',
  Success = 'success'
}

export interface InputProps {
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
   * component size
   **/
  inputSize: 'small' | 'large';
  /**
   * show helper text
   */
  showHelperText: boolean;
  /**
   * input state
   **/
  inputState: EInputState;
  /**
   * show spinner
   **/
  showSpinner: boolean;
  /**
   * is disabled
   **/
  showButton: boolean;
  /**
   * button type string value?
   */
  buttonType?: string;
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
  isButtonLabelVisible?: boolean;
  /**
   * Button contents
   */
  buttonLabel?: string;
  /**
   * is disabled
   **/
  isDisabled: boolean;
  /**
   * width of parent
   **/
  parentWidth?: number;
  /**
   * is reset button
   */
  isResetButton?: boolean;
  /**
   * focus state active
   */
  isFocusState?: boolean;
}

export interface InputPropsWithVariations extends InputProps {
  /**
   * State variations for display
   */
  variations?: InputProps[];
  /**
   * override properties
   */
  overrides?: {
    property: string;
    value: String;
  }[];
}
