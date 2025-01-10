import { EInputState } from '../../common/enums';
import { MultiLineInputProps } from './multi-line-input';

export const multiLineInputStoriesList: MultiLineInputProps[] = [
  {
    ultheme: 'uls',
    labelText: 'Multi Line Input',
    placeholderText: 'Placeholder',
    showHelperText: false,
    inputState: EInputState.Pristine,
  },
  {
    ultheme: 'uls',
    labelText: 'Multi Line Input - Success State',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Success
  },
  {
    ultheme: 'uls',
    labelText: 'Multi Line Input - Error State',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Error,
  },
  {
    ultheme: 'uls',
    labelText: 'Multi Line Input - Focus State',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Pristine,
    isFocusState: true
  },
  {
    ultheme: 'uls',
    labelText: 'Multi Line - Helper Text & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Pristine,
    isDisabled: false,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Multi Line - Success State & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Success,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Multi Line - Error State & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Error,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Multi Line - Character Count',
    placeholderText: 'Placeholder',
    showHelperText: false,
    inputState: EInputState.Pristine,
    isDisabled: false,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Multi Line - Success State & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: false,
    inputState: EInputState.Success,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Multi Line - Error State & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: false,
    inputState: EInputState.Error,
    showCharacterCounter: true
  }
];
