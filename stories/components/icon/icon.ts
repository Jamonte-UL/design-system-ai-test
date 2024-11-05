
export interface IconProps {
  /**
   * Is this the principal call to action on the page?
   */
  commonIcon: string;
  /**
   * How large should the button be?
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Optional color
   */
  colour?: string;
  /**
   * Search Icon
   */
  searchIcon?: string;
}


export const createIcon = ({
  commonIcon = 'account',
  size = 'medium',
  colour = '',
  searchIcon = ''
}: IconProps) => {
  const icon = document.createElement('ul-icon');
  icon.textContent = searchIcon !== '' ? searchIcon : commonIcon;

  icon.className = [`${size}`, `${colour}`].join(' ');

  return icon;
};
