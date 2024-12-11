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
}
