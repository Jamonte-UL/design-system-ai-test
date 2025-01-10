import { ChipProps } from "./chips";

export const chipRenderer = (args: ChipProps) => {
  return `<div class="${args.ultheme} ul-chip ${args.color !== '' ? `-${args.color}`: ''}${args.size === 'small' ? ' -small' : ''}" id="${args.id}" role="status" aria-live="off">
  ${args.hasIcon ? `<i class="ul-icon -small" aria-hidden="true">${args.iconLeft}</i>` : ''}
  ${args.hasAvatar ? `<div class="ul-avatar ${args.size === 'small' ? ' -tiny' : '-small'}" aria-hidden="true">
          ${args.avatarLabel}
        </div>` : ''}
  ${args.text}
  ${args.dismisable ? `<i class="ul-icon ul-icon__padded -medium" aria-hidden="true">${args.iconRight}</i>` : ''}
  </div>`;
}