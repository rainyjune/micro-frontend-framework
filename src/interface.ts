declare global {
  interface Window {
    [key: string]: any
  }
}

export interface ISubApp {
  name: string
  entry: string
  alias: string
  activeRule: string
  container: string
  props: {
    [key: string]: string
  }
}