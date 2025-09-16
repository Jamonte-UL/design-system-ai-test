import { EInputState } from '../../common/enums';

export interface SidebarNavProps {
  /**
   * theme string value?
   * */
  ultheme: string;

  /**
   * The selected nav item
   * */
  selected: string;

  /**
   * Disabled state for nav items
   * */
  disabled: string[];
}
