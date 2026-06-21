import { MaxFileSizeValidator } from "@nestjs/common";

export class CustomMaxFileSizeValidator extends MaxFileSizeValidator {
    buildErrorMessage(): string {
        return 'حجم هر عکس نباید بیشتر از ۲ مگابایت باشد.';
      }
}