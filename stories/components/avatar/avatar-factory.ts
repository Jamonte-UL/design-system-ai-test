import { AvatarProps } from './avatar';

export const avatarRenderer = (args: AvatarProps) => {
  return `<div class="${args.ultheme}">
        ${args.isAvatarImageVisible ? `<img src="/images/avatar.png" class="ul-avatar -${args.size}" alt="avatar">` : `<div class="ul-avatar -${args.size} ${args.team}">${args.label} </div>`}
      </div>`;
};
