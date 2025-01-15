import { ButtonProps } from "./button";

export const buttonRenderer = (args: ButtonProps) => {
    const iconSize = args.isLabelVisible !== true && args.size === 'default' ? 'ul-icon -medium' : 'ul-icon -small';

    if (
      args.isLabelVisible === false &&
      args.leftIcon === false &&
      args.rightIcon === false
    ) {
      args.leftIcon = true;
      args.leftIcons = 'add';
    }

    return `<div class="${args.ultheme}"><button type="button" ${args.isDisabled ? 'disabled' : ''} class="ul-button -${args.buttonType}${args.size === 'small' ? ' -small' : ''}${args.isRounded ? ' -round' : ''}" id="${args.id}">
        ${args.leftIcon ? `<i class="ul-button__icon-left ` + `${iconSize}` + `">${args.leftIcons ? args.leftIcons : ''}</i>` : ``}
        ${args.isLabelVisible ? args.leftIcon || args.rightIcon ? `<span>${args.label}</span>` : `${args.label}` : ''}
        ${args.rightIcon ? `<i class="ul-button__icon-right ` + `${iconSize}` + `">${args.rightIcons ? args.rightIcons : ''}</i>` : ``}
      </button></div>`;
};