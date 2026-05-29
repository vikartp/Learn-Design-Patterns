/**
 * 🎯 PROXY — JavaScript Version (using ES6 Proxy!)
 * 🏃 RUN: node 02-structural-patterns/07-proxy/proxy.js
 */

// Real service
const dataService = {
  fetchData(query) { return `📊 Result for "${query}": [data]`; }
};

// JS has a built-in Proxy object — very powerful!
const loggingProxy = new Proxy(dataService, {
  get(target, prop) {
    if (typeof target[prop] === "function") {
      return (...args) => {
        console.log(`  📝 [LOG] ${prop}(${args.join(", ")}) called`);
        const result = target[prop](...args);
        console.log(`  📝 [LOG] Result: ${result}`);
        return result;
      };
    }
    return target[prop];
  }
});

// Caching proxy using JS Proxy
const cache = new Map();
const cachingProxy = new Proxy(dataService, {
  get(target, prop) {
    if (prop === "fetchData") {
      return (query) => {
        if (cache.has(query)) { console.log(`  ⚡ Cache HIT`); return cache.get(query); }
        console.log(`  🔄 Cache MISS`);
        const result = target.fetchData(query);
        cache.set(query, result);
        return result;
      };
    }
    return target[prop];
  }
});

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 PROXY (JavaScript — ES6 Proxy)       ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("  Logging Proxy:");
loggingProxy.fetchData("users");

console.log("\n  Caching Proxy:");
console.log(`  ${cachingProxy.fetchData("products")}`);
console.log(`  ${cachingProxy.fetchData("products")}`);
console.log();
