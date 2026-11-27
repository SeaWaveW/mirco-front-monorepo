export interface Validate {
    (callback: (flag: boolean, errorObject: AnyObj) => void): void
    (): Promise
} 