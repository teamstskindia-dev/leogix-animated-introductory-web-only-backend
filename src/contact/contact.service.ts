import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { CreateContactDto } from "./create-contact.dto";

export interface ContactRequest {
  id: string;
  name: string;
  email: string;
  company?: string;
  product: string;
  message?: string;
  createdAt: string;
}

/** Stores "Talk to us" requests in a JSON file (swap for a database later). */
@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);
  private readonly file: string;
  private queue: Promise<unknown> = Promise.resolve();

  constructor(config: ConfigService) {
    this.file = resolve(process.cwd(), config.get<string>("CONTACTS_FILE", "data/contacts.json"));
  }

  async create(dto: CreateContactDto): Promise<ContactRequest> {
    const entry: ContactRequest = {
      id: randomUUID(),
      name: dto.name,
      email: dto.email.toLowerCase(),
      company: dto.company || undefined,
      product: dto.product ?? "ecosystem",
      message: dto.message || undefined,
      createdAt: new Date().toISOString(),
    };
    // serialise writes so concurrent requests never clobber each other
    const job = this.queue.then(() => this.append(entry));
    this.queue = job.catch(() => undefined);
    await job;
    this.logger.log(`New contact request ${entry.id} (${entry.product})`);
    return entry;
  }

  private async append(entry: ContactRequest) {
    await mkdir(dirname(this.file), { recursive: true });
    let list: ContactRequest[] = [];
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
