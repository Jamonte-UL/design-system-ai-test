export interface ListProps {
  /**
   * theme string value?
   * */
  ultheme: string;

  /**
   * Show header
   */
  showHeader: boolean;

  /**
   * Include a badge in the list header
   */
  includeHeaderBadge: boolean;

  /**
   * List style
   */
  style: string;

  /**
   * List depth
   */
  depth: number;

  /**
   * Text overflow
   */
  overflow: string;

  /**
   * Selected
   */
  selected: string[];

  /**
   * Disabled
   */
  disabled: string[];
}
