/**
 * Minimal structured logger. Use instead of console.log per project conventions.
 * In dev: pretty-printed. In prod: single-line JSON.
 */

type LogLevel = "debug" | "info" | "warn" | "error";

interface LogFields {
  [key: string]: unknown;
}

const isProd = process.env.NODE_ENV === "production";

function emit(level: LogLevel, msg: string, fields?: LogFields): void {
  const entry = {
    ts: new Date().toISOString(),
    level,
    msg,
    ...(fields ?? {}),
  };
  if (isProd) {
    // single-line JSON for log aggregators
    process.stdout.write(`${JSON.stringify(entry)}\n`);
  } else {
    const prefix = `[${entry.ts}] ${level.toUpperCase()}`;
    if (fields && Object.keys(fields).length > 0) {
      process.stdout.write(`${prefix} ${msg} ${JSON.stringify(fields)}\n`);
    } else {
      process.stdout.write(`${prefix} ${msg}\n`);
    }
  }
}

export const logger = {
  debug: (msg: string, fields?: LogFields) => emit("debug", msg, fields),
  info: (msg: string, fields?: LogFields) => emit("info", msg, fields),
  warn: (msg: string, fields?: LogFields) => emit("warn", msg, fields),
  error: (msg: string, fields?: LogFields) => emit("error", msg, fields),
};
