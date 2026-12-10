import { Controller, Get } from "@nestjs/common";
import { FAQ, INDUSTRIES, MODES, PLANS, SAMPLE_CALLS } from "./content.data";

@Controller()
export class ContentController {
  /** Everything the Leogix Sales page shows, in one call. */
  @Get("content")
  getContent() {
    return { modes: MODES, sampleCalls: SAMPLE_CALLS, industries: INDUSTRIES, plans: PLANS, faq: FAQ };
  }

  @Get("plans")
  getPlans() {
    return PLANS;
  }
}
