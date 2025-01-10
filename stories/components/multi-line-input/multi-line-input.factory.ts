import { EInputState } from '../../common/enums';
import { MultiLineInputProps } from './multi-line-input';

export const multiLineInputRenderer = (args: MultiLineInputProps) => {
  let helperTextIcon = `${args.inputState !== EInputState.Pristine ? (args.inputState === EInputState.Success ? `<i class="ul-icon -small ul-multi-line-input__state-icon">check</i>` : `<i class="ul-icon -small ul-multi-line-input__state-icon">close</i>`) : ''}`;
  let helperTextClass = `${args.inputState !== EInputState.Pristine ? (args.inputState === EInputState.Success ? 'ul-multi-line-input__helper-text--success' : 'ul-multi-line-input__helper-text--error') : ''}`;
  let bottomRow = `<span class="ul-multi-line-input__helper-text-wrapper"><span ${args.showHelperText ? `class="ul-multi-line-input__helper-text ${helperTextClass}">${helperTextIcon} Helper text goes here when needed</span>` : '/> </span>'}${args.showCharacterCounter ? `<span class="ul-multi-line-input__character-counter">0/256</span>` : ''}</span>`;

  let inputStateClass = `ul-multi-line-input__input--${args.inputState}`;

  return `<div class="${args.ultheme} ul-multi-line-input" style="width: ${args.parentWidth ?? 360}px; margin-bottom: 16px;" ${args.isDisabled ? 'disabled' : ''}>
    <label for="${args.isFocusState ? 'ul-text-area' : 'multi-line-input'}">${args.labelText}</label>
    <textarea ${args.isFocusState ? 'id="ul-text-area"' : 'id="multi-line-input"'} name="multi-line-input" placeholder="${args.placeholderText}" class="ul-multi-line-input__input ${inputStateClass} ${ args.showHelperText || args.showCharacterCounter ? '-helper-text' : ''}"></textarea>
    ${bottomRow}
  </div>`;
};
