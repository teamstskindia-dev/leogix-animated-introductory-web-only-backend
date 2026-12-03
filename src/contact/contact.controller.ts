import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { randomUUID } from "node:crypto";
import { ContactService } from "./contact.service";
import { CreateContactDto } from "./create-contact.dto";

@Controller("contact")
export class ContactController {
  constructor(private readonly contacts: ContactService) {}

  /** "Talk to us" form. Max 5 submissions per minute per IP. */
  @Post()
  @HttpCode(201)
  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  async create(@Body() dto: CreateContactDto) {
    // honeypot filled in → pretend success, store nothing
    if (dto.website) return { ok: true, id: randomUUID() };
    const entry = await this.contacts.create(dto);
    return { ok: true, id: entry.id };
  }
}
