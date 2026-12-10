import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { randomUUID } from "node:crypto";
import { CreateDemoRequestDto } from "./create-demo-request.dto";
import { DemoService } from "./demo.service";

@Controller("demo-requests")
export class DemoController {
  constructor(private readonly demos: DemoService) {}

  /** "Book a demo" requests. Max 5 per minute per IP. */
  @Post()
  @HttpCode(201)
  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  async create(@Body() dto: CreateDemoRequestDto) {
    // honeypot filled in → pretend success, store nothing
    if (dto.website) return { ok: true, id: randomUUID() };
    const entry = await this.demos.create(dto);
    return { ok: true, id: entry.id };
  }
}
