export interface AvatarProps {
  /**
   * theme string value?
   * */
  ultheme?: string;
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
  /**
   * avatar image visibility
   */
  isAvatarImageVisible?: boolean;
}

export interface AvatarVariationsOverrides {
  /**
   * State variations for display
   */
  variations: AvatarProps[];
  /**
   * override properties
   */
  overrides: {
    property: string;
    value: string | boolean;
  }[];
}