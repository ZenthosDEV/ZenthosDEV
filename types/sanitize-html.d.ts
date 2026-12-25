declare module "sanitize-html" {
  interface IOptions {
    allowedTags?: string[];
    allowedAttributes?: Record<string, string[]>;
    allowedSchemes?: string[];
    allowedSchemesByTag?: Record<string, string[]>;
    transformTags?: Record<string, unknown>;
  }

  function sanitizeHtml(dirty: string, options?: IOptions): string;
  namespace sanitizeHtml {
    function simpleTransform(
      newTagName: string,
      newAttribs: Record<string, string>,
      merge?: boolean
    ): unknown;
  }

  export default sanitizeHtml;
}
