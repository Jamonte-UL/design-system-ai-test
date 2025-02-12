import { EInputState } from '../../common/enums';
import { InputProps } from './input';

export const inputRenderer = (args: InputProps) => {
  let helperTextIcon = `${args.inputState !== EInputState.Pristine && !args.isDisabled ? (args.inputState === EInputState.Success ? `<i class="ul-icon -small ul-input__state-icon">check</i>` : `<i class="ul-icon -small ul-input__state-icon">close</i>`) : ''}`;
  let helperTextClass = `${args.inputState !== EInputState.Pristine && !args.isDisabled ? (args.inputState === EInputState.Success ? 'ul-input__helper-text--success' : 'ul-input__helper-text--error') : ''}`;
  let helperText = `${args.showHelperText || args.inputState !== EInputState.Pristine ? `<span class="ul-input__helper-text ${helperTextClass}">${helperTextIcon} Helper text goes here when needed</span>` : ''}`;
  let inputStateClass = `ul-input__wrapper--${args.inputState}`;
  let isDisabled = args.isDisabled ? 'disabled' : '';

  let iconSize =
    args.inputSize === 'large' ? 'ul-icon -medium' : 'ul-icon -small';

  let button = args.showButton
    ? ` <button type="button" ${args.isDisabled ? 'disabled' : ''} class="ul-button ul-input__button -${args.buttonType}${args.inputSize === 'small' ? ' -small' : ''} ul-input__${args.ultheme}-button">
        ${args.leftIcon ? `<i class="ul-button__icon-left ` + `${iconSize}` + `">${args.leftIcons ? args.leftIcons : ''}</i>` : ``}
        ${args.isButtonLabelVisible ? (args.leftIcon || args.rightIcon ? `<span>${args.buttonLabel}</span>` : `${args.buttonLabel}`) : ''}
        ${args.rightIcon ? `<i class="ul-button__icon-right ` + `${iconSize}` + `">${args.rightIcons ? args.rightIcons : ''}</i>` : ``}
      </button>`
    : '';

  if (args.isResetButton) {
    let resetButtonSize = args.inputSize === 'large' ? '-large' : '-medium';
    let resetIconSize =
      args.inputSize === 'large' ? 'ul-icon -small' : 'ul-icon -extra-small';
    button = `<button type="button" class="ul-reset-button ${resetButtonSize} -input ul-input__reset-button">  
        <i class="ul-button__icon-left ul-icon ${resetIconSize}">close</i>
      </button>`;
  }

  return `
      <div class="${args.ultheme} ul-input -${args.inputSize} ${isDisabled ? '-disabled' : ''}" style="width: ${args.parentWidth ?? 343}px; margin-bottom: 32px;" >
        <label class="ul-input__label" for="first-name">${args.labelText}</label>
        <div class="ul-input__wrapper ${inputStateClass}">
          <input class="ul-input__input" type="text" name="group" ${args.isFocusState ? 'id="first-name"' : ''} placeholder="${args.placeholderText}" ${isDisabled}>
          ${args.showSpinner ? `<div class="${args.ultheme} ul-spinner ${args.inputSize === 'large' ? '-medium' : '-small'} ul-input__spinner"></div>` : ''}
          ${button}
        </div>
        ${helperText}
      </div>
    `;
};
