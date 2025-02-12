import { EInputState } from '../../common/enums';
import { TextareaProps } from './textarea';

export const textareaRenderer = (args: TextareaProps) => {
  let helperTextIcon = `${args.inputState !== EInputState.Pristine && !args.isDisabled ? (args.inputState === EInputState.Success ? `<i class="ul-icon -small ul-textarea__state-icon">check</i>` : `<i class="ul-icon -small ul-textarea__state-icon">close</i>`) : ''}`;
  let helperTextClass = `${args.inputState !== EInputState.Pristine && !args.isDisabled ? (args.inputState === EInputState.Success ? 'ul-textarea__helper-text--success' : 'ul-textarea__helper-text--error') : ''}`;
  let bottomRow = `<span class="ul-textarea__helper-text-wrapper"><span ${args.showHelperText ? `class="ul-textarea__helper-text ${helperTextClass}">${helperTextIcon} Helper text goes here when needed</span>` : '> </span>'}${args.showCharacterCounter ? `<span class="ul-textarea__character-counter">0/256</span>` : ''}</span>`;

  let inputStateClass = `ul-textarea__input--${args.inputState}`;

  return `<div class="${args.ultheme} ul-textarea ${args.isDisabled ? '-disabled' : ''}" style="width: ${args.parentWidth ?? 360}px; margin-bottom: 16px;">
    <label class="ul-textarea__label" for="${args.isFocusState ? 'ul-text-area' : 'textarea'}">${args.labelText}</label>
    <textarea ${args.isFocusState ? 'id="ul-text-area"' : 'id="textarea"'}  ${args.isDisabled ? 'disabled' : ''} name="textarea" placeholder="${args.placeholderText}" class="ul-textarea__input ${inputStateClass} ${args.showHelperText || args.showCharacterCounter ? '-helper-text' : ''}"></textarea>
    ${bottomRow}
  </div>`;
};
