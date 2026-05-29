export {};

/**
 * ============================================================
 * 🎯 BUILDER — Real-World: HTTP Request Builder
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/04-builder/real-world-example.ts
 * ============================================================
 */

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

interface HttpRequest {
  method: HttpMethod;
  url: string;
  headers: Record<string, string>;
  body?: string;
  timeout: number;
  retries: number;
}

class RequestBuilder {
  private request: Partial<HttpRequest> = {};

  constructor() {
    this.reset();
  }

  reset(): this {
    this.request = { headers: {}, timeout: 5000, retries: 0 };
    return this;
  }

  setMethod(method: HttpMethod): this {
    this.request.method = method;
    return this;
  }

  setUrl(url: string): this {
    this.request.url = url;
    return this;
  }

  setHeader(key: string, value: string): this {
    this.request.headers![key] = value;
    return this;
  }

  setAuth(token: string): this {
    this.request.headers!["Authorization"] = `Bearer ${token}`;
    return this;
  }

  setBody(body: Record<string, unknown>): this {
    this.request.body = JSON.stringify(body);
    this.request.headers!["Content-Type"] = "application/json";
    return this;
  }

  setTimeout(ms: number): this {
    this.request.timeout = ms;
    return this;
  }

  setRetries(count: number): this {
    this.request.retries = count;
    return this;
  }

  build(): HttpRequest {
    if (!this.request.method || !this.request.url) {
      throw new Error("Method and URL are required!");
    }
    const result = { ...this.request } as HttpRequest;
    this.reset();
    return result;
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║  🎯 BUILDER — HTTP Request Builder           ║");
console.log("╚══════════════════════════════════════════════╝\n");

const builder = new RequestBuilder();

// Simple GET
const getRequest = builder
  .setMethod("GET")
  .setUrl("https://api.example.com/users")
  .setAuth("my-jwt-token")
  .build();

console.log("1️⃣  GET Request:");
console.log(`  ${JSON.stringify(getRequest, null, 2)}\n`);

// Complex POST
const postRequest = builder
  .setMethod("POST")
  .setUrl("https://api.example.com/users")
  .setAuth("my-jwt-token")
  .setHeader("X-Request-Id", "req-12345")
  .setBody({ name: "Alice", email: "alice@example.com" })
  .setTimeout(10000)
  .setRetries(3)
  .build();

console.log("2️⃣  POST Request:");
console.log(`  ${JSON.stringify(postRequest, null, 2)}\n`);
