import { GroupButtonProps } from './group-buttons';

export const GroupButtonListRenderer = (args: GroupButtonProps) => {
  const renderButtons = (labels) =>
    labels
      .map(
        (label) => `
          <button type="button" class="ul-button -${args.buttonType}${args.size === 'small' ? ' -small' : ''}">
            ${label}
          </button>
          `
      )
      .join('');

  return `
        <div class="${args.ultheme}">
        <div class="ul-group-buttons -${args.buttonType}">
          ${renderButtons(args.label)}
        </div>
        <br/>
        <div class="ul-group-buttons -${args.buttonType}">
          ${renderButtons(args.label2)}
        </div>
        <br/>
        <div class="ul-group-buttons -${args.buttonType}">
          ${renderButtons(args.label3)}
        </div>
        <br/>
        <div class="ul-group-buttons -${args.buttonType}">
          ${renderButtons(args.label4)}
        </div>
        </div>
      `;
};
