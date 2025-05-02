import { BadgeProps } from "../badge/badge";

export const badgesIconsRenderer = (args: BadgeProps) => {
  return `<div class="${args.ultheme} ul-badge-with-icon" role="status" aria-live="off">
    <i class="ul-icon -medium -default" aria-hidden="true">notifications</i>
    <span class="ul-badge -${args.color} ${args.size === 'small' ? ' -small' : ''}" aria-label="${args.label}">${args.label}</span>
</div>`;
}