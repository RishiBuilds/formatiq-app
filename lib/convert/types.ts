export type TextStyle = {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strike: boolean;
};

export type InlineNode = {
  text: string;
  style: TextStyle;
};

export type ListItem = {
  children: InlineNode[];
  blocks: BlockNode[];
};

export type BlockNode =
  | { type: "paragraph"; children: InlineNode[] }
  | { type: "heading"; children: InlineNode[] }
  | { type: "list"; ordered: boolean; items: ListItem[] }
  | { type: "code"; text: string }
  | { type: "table"; rows: string[][] };

export type ConvertInput = {
  html?: string | null;
  text?: string | null;
};

export const EMPTY_STYLE: Readonly<TextStyle> = Object.freeze({
  bold: false,
  italic: false,
  underline: false,
  strike: false,
});