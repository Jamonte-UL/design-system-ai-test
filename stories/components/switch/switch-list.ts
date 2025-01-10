import { SwitchProps } from './switch';

export const switchStoriesList: SwitchProps[] = [
  {
    ultheme: 'uls',
    labelText: 'Switch - Off',
    switchSize: 'large',
    isFocused: false
  },
  {
    ultheme: 'uls',
    labelText: 'Switch - Focused',
    switchSize: 'large',
    isFocused: true
  },
  {
    ultheme: 'uls',
    labelText: 'Switch - On',
    switchSize: 'large',
    isFocused: false,
    isSwitchOn: true
  },
  {
    ultheme: 'uls',
    labelText: 'Disabled Switch - On',
    switchSize: 'large',
    isFocused: false,
    isSwitchOn: true,
    isDisabled: true
  },
  {
    ultheme: 'uls',
    labelText: 'Disabled Switch - Off',
    switchSize: 'large',
    isFocused: false,
    isSwitchOn: false,
    isDisabled: true
  },
  {
    ultheme: 'uls',
    labelText: 'Switch - Off',
    switchSize: 'small',
    isFocused: false
  },
  {
    ultheme: 'uls',
    labelText: 'Switch - On',
    switchSize: 'small',
    isFocused: false,
    isSwitchOn: true
  },
  {
    ultheme: 'uls',
    labelText: 'Disabled Switch - On',
    switchSize: 'small',
    isFocused: false,
    isSwitchOn: true,
    isDisabled: true
  },
  {
    ultheme: 'uls',
    labelText: 'Disabled Switch - Off',
    switchSize: 'small',
    isFocused: false,
    isSwitchOn: false,
    isDisabled: true
  }
];
