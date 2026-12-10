import { Transform } from "class-transformer";
import { IsEmail, IsIn, IsOptional, IsString, Length, Matches, MaxLength } from "class-validator";

const trim = ({ value }: { value: unknown }) => (typeof value === "string" ? value.trim() : value);

export const PLAN_INTERESTS = ["starter", "growth", "enterprise"] as const;

/** A "Book a demo" request for Leogix Sales. */
export class CreateDemoRequestDto {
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
  @Matches(/^[+\d][\d\s()-]{6,19}$/, { message: "Please enter a valid phone number." })
  phone?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(120)
  company?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(60)
  industry?: string;

  @IsOptional()
  @IsIn(PLAN_INTERESTS, { message: "Unknown plan." })
  plan?: (typeof PLAN_INTERESTS)[number];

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
