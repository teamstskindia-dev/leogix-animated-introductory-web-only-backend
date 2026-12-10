import { Controller, Get } from "@nestjs/common";

@Controller("health")
export class HealthController {
  @Get()
  check() {
    return { status: "ok", service: "leogix-sales-api", time: new Date().toISOString() };
  }
}
