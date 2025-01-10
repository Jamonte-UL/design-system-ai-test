import { BadgeProps } from '../badge/badge';

export const dotBadgesRenderer = (args: BadgeProps) => {
  return `<span class="${args.ultheme} ul-badge ${args.color ? `-${args.color}` : ''} -extra-small" role="status" aria-live="off"></span>`;
};
