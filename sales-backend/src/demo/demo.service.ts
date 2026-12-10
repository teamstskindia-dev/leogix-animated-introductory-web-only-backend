import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { CreateDemoRequestDto } from "./create-demo-request.dto";

export interface DemoRequest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  industry?: string;
  plan?: string;
  message?: string;
  createdAt: string;
}

/** Stores "Book a demo" requests in a JSON file (swap for a database later). */
@Injectable()
export class DemoService {
  private readonly logger = new Logger(DemoService.name);
  private readonly file: string;
  private queue: Promise<unknown> = Promise.resolve();

  constructor(config: ConfigService) {
    this.file = resolve(process.cwd(), config.get<string>("DEMO_REQUESTS_FILE", "data/demo-requests.json"));
  }

  async create(dto: CreateDemoRequestDto): Promise<DemoRequest> {
    const entry: DemoRequest = {
      id: randomUUID(),
      name: dto.name,
      email: dto.email.toLowerCase(),
      phone: dto.phone || undefined,
      company: dto.company || undefined,
      industry: dto.industry || undefined,
      plan: dto.plan,
      message: dto.message || undefined,
      createdAt: new Date().toISOString(),
    };
    // serialise writes so concurrent requests never clobber each other
    const job = this.queue.then(() => this.append(entry));
    this.queue = job.catch(() => undefined);
    await job;
    this.logger.log(`New demo request ${entry.id}${entry.plan ? ` (${entry.plan})` : ""}`);
    return entry;
  }

  private async append(entry: DemoRequest) {
    await mkdir(dirname(this.file), { recursive: true });
    let list: DemoRequest[] = [];
    try {
      list = JSON.parse(await readFile(this.file, "utf8"));
    } catch {
      list = [];
    }
    list.push(entry);
    const tmp = `${this.file}.tmp`;
    await writeFile(tmp, JSON.stringify(list, null, 2), "utf8");
    await rename(tmp, this.file);
  }
}
