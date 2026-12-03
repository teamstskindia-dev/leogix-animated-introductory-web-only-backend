import { Transform } from "class-transformer";
import { IsEmail, IsIn, IsOptional, IsString, Length, MaxLength } from "class-validator";

const trim = ({ value }: { value: unknown }) => (typeof value === "string" ? value.trim() : value);

export const PRODUCT_INTERESTS = ["sales", "ask", "support", "ecosystem"] as const;

export class CreateContactDto {
  @Transform(trim)
  @IsString()
  @Length(2, 80, { message: "Please enter your name (2–80 characters)." })
  name: string;

  @Transform(trim)
  @IsEmail({}, { message: "Please enter a valid email address." })
  @MaxLength(160)
  email: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(120)
  company?: string;

  @IsOptional()
  @IsIn(PRODUCT_INTERESTS, { message: "Unknown product." })
  product?: (typeof PRODUCT_INTERESTS)[number];

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(2000, { message: "Message is too long (2000 characters max)." })
  message?: string;

  /** Honeypot field: real people never see or fill it. */
  @IsOptional()
  @IsString()
  website?: string;
}
