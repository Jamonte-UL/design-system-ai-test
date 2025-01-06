import { LozengeProps } from "./lozenge";

export const lozegneRenderer = (args: LozengeProps) => {
    const iconSize = args.size === 'default' ? 'ul-icon ul-icon__padded -medium' : 'ul-icon ul-icon__padded -small';

    return `<div class="${args.ultheme} ul-lozenge ${args.size === 'small' ? ' -small' : ''} -${args.color}">
    ${args.leftIcon ? `<i class="${iconSize}">${args.leftIcons ? args.leftIcons : ''}</i>` : ``}
    ${args.text}
    ${args.rightIcon ? `<i class="${iconSize}">${args.rightIcons ? args.rightIcons : ''}</i>` : ``}
    </div>`;
};