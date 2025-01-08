import { BadgeProps } from "./badge";

export const badgeRenderer = (args: BadgeProps) => {
  return `<span class="${args.ultheme} ul-badge -${args.color} ${args.size === 'small' ? ' -small' : ''}"  role="status" aria-live="off">${args.label}</span>`;
}