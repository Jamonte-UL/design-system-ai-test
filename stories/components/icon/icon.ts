
export interface IconProps {
  /**
   * Theme selection
   * 
   */
  theme: string;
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
  const icon = document.createElement('i');
  const colours = colour ? ` -${colour}` : '';
  icon.textContent = searchIcon !== '' ? searchIcon : commonIcon;

  icon.className = `ul-icon -${size}${colours}`;

  return icon;
};
