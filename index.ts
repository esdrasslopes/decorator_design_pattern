interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string) {
    console.log(message);
  }
}

class TimestampLogger implements Logger {
  constructor(private logger: Logger) {}

  log(message: string) {
    this.logger.log(`[${new Date().toISOString()}] ${message}`);
  }
}

class LevelLogger implements Logger {
  constructor(
    private logger: Logger,
    private level: "INFO" | "WARN" | "ERROR",
  ) {}

  log(message: string) {
    this.logger.log(`[${this.level}] ${message}`);
  }
}

class ContextLogger implements Logger {
  constructor(
    private logger: Logger,
    private context: string,
  ) {}

  log(message: string) {
    this.logger.log(`[${this.context}] ${message}`);
  }
}

const base = new ConsoleLogger();
const withContext = new ContextLogger(base, "PaymentService");
const withLevel = new LevelLogger(withContext, "ERROR");
const logger = new TimestampLogger(withLevel);

logger.log("Failed to process payment.");
// [2024-03-15T10:23:41.000Z] [ERROR] [PaymentService] Failed to process payment.

const authLogger = new TimestampLogger(
  new LevelLogger(new ContextLogger(base, "AuthService"), "WARN"),
);

authLogger.log("Invalid login attempt.");
// // [2024-03-15T10:23:41.000Z] [WARN] [AuthService] Invalid login attempt.
