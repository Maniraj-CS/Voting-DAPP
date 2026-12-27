declare module "express-fileupload" {
  import type { RequestHandler } from "express";

  interface FileUploadOptions {
    extended?: boolean;
    [key: string]: unknown;
  }

  function fileUpload(options?: FileUploadOptions): RequestHandler;

  export default fileUpload;
}
