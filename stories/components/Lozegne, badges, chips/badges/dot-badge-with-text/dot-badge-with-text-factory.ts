import { BadgeProps } from '../badge/badge';

export const dotBadgeWithTextRenderer = (args: BadgeProps) => {
  return `<div class="${args.ultheme} ul-badge-with-text" role="status" aria-live="off">
    <span class="ul-badge -${args.color} -extra-small" aria-hidden="true"></span>${args.text}
</div>`;
};
