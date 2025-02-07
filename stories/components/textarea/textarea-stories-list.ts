import { EInputState } from '../../common/enums';
import { TextareaProps } from './textarea';

export const textareaStoriesList: TextareaProps[] = [
  {
    ultheme: 'uls',
    labelText: 'Textarea Label',
    placeholderText: 'Placeholder',
    showHelperText: false,
    inputState: EInputState.Pristine
  },
  {
    ultheme: 'uls',
    labelText: 'Textarea - Success State',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Success
  },
  {
    ultheme: 'uls',
    labelText: 'Textarea - Error State',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Error
  },
  {
    ultheme: 'uls',
    labelText: 'Textarea - Focus State',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Pristine,
    isFocusState: true
  },
  {
    ultheme: 'uls',
    labelText: 'Textarea - Helper Text & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Pristine,
    isDisabled: false,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Textarea - Success State & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Success,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Textarea - Error State & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: true,
    inputState: EInputState.Error,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Textarea - Character Count',
    placeholderText: 'Placeholder',
    showHelperText: false,
    inputState: EInputState.Pristine,
    isDisabled: false,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Textarea - Success State & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: false,
    inputState: EInputState.Success,
    showCharacterCounter: true
  },
  {
    ultheme: 'uls',
    labelText: 'Textarea - Error State & Character Count',
    placeholderText: 'Placeholder',
    showHelperText: false,
    inputState: EInputState.Error,
    showCharacterCounter: true
  }
];
