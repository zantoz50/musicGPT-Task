export type WSEvent =
  | { type: "GENERATION_PROGRESS"; id: string; progress: number }
  | { type: "GENERATION_COMPLETE"; id: string }
  | { type: "GENERATION_FAILED"; id: string; error: string }
  | {type :'GENERATION_INVALID' ; id :string ; error:string};

