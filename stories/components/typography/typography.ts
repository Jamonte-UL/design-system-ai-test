import { EInputState } from '../../common/enums';

export interface TypographyProps {
  /**
   * theme string value?
   * */
  ultheme: string;

  /**
   * Include Subtitles for Page, Section and Paragraph headings.
   */
  includeSubtitles: boolean;

  /**
   * Include the overline in the Paragraph heading.
   */
  includeOverline: boolean;

  /**
   * Demonstrate what titles/subtitles look like when they wrap.
   */
  demoWrapping: boolean;
}

export interface TitleProps {
   /**
    * theme string value?
    * */
   ultheme: string;
 
   /**
    * title text
    **/
   titleText: string;
 
   /**
    * subtitle title text
    **/
   subtitleText: string;
 
   /**
    * overline title text
    **/
   overlineText: string;
 
   /**
    * Demonstrate what titles/subtitles look like when they wrap.
    */
   demoWrapping: boolean;
}

export interface BodyProps {
   /**
    * theme string value?
    * */
   ultheme: string;

   /**
    * bodyText string value?
    */
   bodyText: string;
}
