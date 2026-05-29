export {};

/**
 * ============================================================
 * 🎯 MIDDLEWARE PATTERN — Express-Style Pipeline
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 04-modern-patterns/04-middleware/middleware.ts
 * ============================================================
 */

// Types
interface Context {
  path: string;
  method: string;
  headers: Record<string, string>;
  body?: unknown;
  user?: { id: string; role: string };
  response?: { status: number; body: unknown };
  startTime?: number;
}

type NextFunction = () => void;
type MiddlewareFunction = (ctx: Context, next: NextFunction) => void;

// Middleware Pipeline
class MiddlewarePipeline {
  private middlewares: MiddlewareFunction[] = [];

  use(middleware: MiddlewareFunction): this {
    this.middlewares.push(middleware);
    return this;
  }

  execute(ctx: Context): void {
    let index = 0;

    const next = (): void => {
      if (index < this.middlewares.length) {
        const middleware = this.middlewares[index++];
        middleware(ctx, next);
      }
    };

    next();
  }
}

// ─── Concrete Middleware Functions ─────

const logger: MiddlewareFunction = (ctx, next) => {
  ctx.startTime = Date.now();
  console.log(`  📝 [Logger] ${ctx.method} ${ctx.path}`);
  next();
  const duration = Date.now() - (ctx.startTime || 0);
  console.log(`  📝 [Logger] Completed in ${duration}ms — Status: ${ctx.response?.status}`);
};

const auth: MiddlewareFunction = (ctx, next) => {
  const token = ctx.headers["authorization"];
  if (!token) {
    ctx.response = { status: 401, body: { error: "Unauthorized" } };
    console.log(`  🔐 [Auth] ❌ No token — blocked!`);
    return; // Don't call next() — stops the pipeline!
  }
  ctx.user = { id: "user-123", role: "admin" };
  console.log(`  🔐 [Auth] ✅ Authenticated as ${ctx.user.id}`);
  next();
};

const rateLimiter: MiddlewareFunction = (ctx, next) => {
  // Simplified — in real code you'd track request counts
  console.log(`  ⏱️  [RateLimit] Request allowed`);
  next();
};

const requestHandler: MiddlewareFunction = (ctx, _next) => {
  ctx.response = {
    status: 200,
    body: { message: `Handled ${ctx.method} ${ctx.path}`, user: ctx.user?.id },
  };
  console.log(`  ✅ [Handler] Response: ${JSON.stringify(ctx.response.body)}`);
};

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 MIDDLEWARE PATTERN                    ║");
console.log("╚══════════════════════════════════════════════╝\n");

const pipeline = new MiddlewarePipeline();
pipeline.use(logger).use(rateLimiter).use(auth).use(requestHandler);

console.log("1️⃣  Authenticated request:");
console.log("─────────────────────────────────────────────");
pipeline.execute({
  path: "/api/users",
  method: "GET",
  headers: { authorization: "Bearer token-123" },
});

console.log("\n2️⃣  Unauthenticated request (blocked by auth middleware):");
console.log("─────────────────────────────────────────────");
pipeline.execute({
  path: "/api/admin",
  method: "POST",
  headers: {},
});

console.log("\n💡 Each middleware can modify context, call next(), or stop the chain.\n");
