export interface PropsWithVariations<T> {
    /**
     * State variations for display
     */
    variations?: T[];
    /**
     * override properties
     */
    overrides?: {
      property: string;
      value: String;
    }[]
  }
  