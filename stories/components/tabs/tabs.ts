export interface TabsProps {
  /**
   * theme string value?
   * */
  ultheme: string;
  /**   
   * Which tab is selected (tab1, tab2, etc)
   **/
  selected: string;
  /**
   * How large should the button be? (string)
   */
  size: 'Medium' | 'Large';
  /**
   * Which style should the button follow: Primary or Secondary
   */
  style: 'Primary' | 'Secondary';
  /**   
   * Are dividers shown
   **/
  isDividersVisible: boolean;
}
