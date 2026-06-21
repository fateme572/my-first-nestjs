import { FileTypeValidator } from "@nestjs/common";

export class CustomFileTypeValidator extends FileTypeValidator {
    buildErrorMessage(): string {
        return 'فقط فرمت‌های png, jpeg و jpg مجاز هستند.';
      }
}