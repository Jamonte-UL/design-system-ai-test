import { SwitchProps } from './switch';

export const switchRenderer = (args: SwitchProps) => {
  return `<div class="${args.ultheme} ul-switch -${args.switchSize}" style="margin-bottom: 16px;">
      <label ${args.isFocused ? 'for="switch"' : 'for="focused-switch"'}>${args.labelText}</label>
      <input type="checkbox" value="true" role="checkbox" name="switch" ${args.isFocused ? 'id="focused-switch"' : 'id="switch"'} ${args.isSwitchOn ? 'checked' : ''} ${args.isDisabled ? 'disabled' : ''}>
    </div>`;
};
