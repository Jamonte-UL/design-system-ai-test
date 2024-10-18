export interface AvatarProps {
  /**
   * theme string value?
   * */
  ultheme: string;
  /**
   * How large should the button be?
   */
  size?: 'tiny' | 'small' | 'medium' | 'large';
  /**
   * Button contents
   */
  label: string;
  /**
   * team color
   */
  team?: string;
}
