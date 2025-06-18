export interface ListItemProps {
  /**
   * theme string value?
   * */
  theme: string;

  /**
   * Item icon
   */
  leftIcon: string;

  /**
   * Item avatar
   */
  leftAvatar: string;

  /**
   * Item text
   */
  leftText: string;

  /**
   * Text overflow
   */
  textOverflow: string;

  /**
   * Item badge
   */
  rightBadge: string;

  /**
   *
   */
  rightIcon: string;

  /**
   * Selected
   */
  selected: boolean;

  /**
   * Disabled
   */
  disabled: boolean;
}
