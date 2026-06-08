declare module "wowjs" {
  export interface WOWOptions {
    boxClass?: string;
    animateClass?: string;
    offset?: number;
    mobile?: boolean;
    live?: boolean;
    callback?: (box: HTMLElement) => void;
    scrollContainer?: string | null;
    resetAnimation?: boolean;
  }

  export class WOW {
    sync() {
      throw new Error("Method not implemented.");
    }
    constructor(options?: WOWOptions);
    init(): void;
  }
}
