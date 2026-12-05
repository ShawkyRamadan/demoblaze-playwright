import { mkdirSync, appendFileSync } from 'node:fs';
import { basename, extname, isAbsolute, join, relative, resolve, sep } from 'node:path';

type LogLevel = 'TRACE' | 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

/**
 * Centralized logger for test execution.
 *
 * Writes to both console and external log file. All logs include timestamp, level and component.
 * Logs are appended to a file per test run to avoid overwriting previous executions.
 * Log files are stored in `logs/` directory and created automatically.
 *
 * Example usage:
 * ```typescript
 * Logger.info('User logged in successfully');
 * Logger.debug('Adding product to cart', { productId: 123 });
 * Logger.error('Purchase failed', error);
 * ```
 */
export class Logger {
    private static readonly LOG_DIR = join(process.cwd(), 'logs');
    private static readonly LOG_FILE = Logger.getLogFilePath();
    private static initialized = false;

    private static getLogFilePath(): string {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5); // YYYY-MM-DDTHH-mm-ss
        return join(Logger.LOG_DIR, `test-${timestamp}.log`);
    }

    private static initialize(): void {
        if (Logger.initialized) return;
        try {
            mkdirSync(Logger.LOG_DIR, { recursive: true });
            Logger.initialized = true;
        } catch (error) {
            console.error('[Logger] Failed to create logs directory:', error);
        }
    }

    private static formatTimestamp(): string {
        return new Date().toISOString().replace('T', ' ').slice(0, 19);
    }

    private static formatLogEntry(level: LogLevel, component: string, message: string, data?: unknown): string {
        const timestamp = Logger.formatTimestamp();
        let entry = `[${timestamp}] [${level}] [${component}] ${message}`;
        if (data !== undefined) {
            try {
                entry += ` | ${JSON.stringify(data)}`;
            } catch {
                entry += ` | [circular or unserializable data]`;
            }
        }
        return entry;
    }

    private static write(level: LogLevel, message: string, data?: unknown): void {
        Logger.initialize();
        const stack = new Error().stack?.split('\n');
        const frame = stack?.[3];
        const caller = frame?.match(/^\s*at (?:async )?(?:(.*?) \()?(.+?):\d+:\d+\)?$/);
        const file = caller?.[2];
        const sourcePath = file ? relative(resolve(__dirname, '..'), file) : undefined;
        const source = sourcePath && !sourcePath.startsWith(`..${sep}`) && !isAbsolute(sourcePath)
            ? sourcePath
            : file ? basename(file) : undefined;
        const extension = source ? extname(source) : '';
        const moduleName = extension ? source?.slice(0, -extension.length) : source;
        let functionName = caller?.[1]?.replace(/ \[as .+\]$/, '');
        if (stack?.[4]?.includes(`${sep}utils${sep}step.ts:`)) {
            functionName = functionName?.replace(/\.call$/, '');
        }
        const component = moduleName && `${moduleName.split(sep).join('.').replaceAll('[', '').replaceAll(']', '')}${functionName ? `.${functionName}` : ''}`;
        if (!component) {
            console.error('[Logger] Failed to identify log caller');
        }
        const entry = Logger.formatLogEntry(level, component ?? 'unknown', message, data);
        console.log(entry);
        try {
            appendFileSync(Logger.LOG_FILE, `${entry}\n`);
        } catch (error) {
            console.error('[Logger] Failed to write to log file:', error);
        }
    }

    static trace(message: string, data?: unknown): void {
        Logger.write('TRACE', message, data);
    }

    static debug(message: string, data?: unknown): void {
        Logger.write('DEBUG', message, data);
    }

    static info(message: string, data?: unknown): void {
        Logger.write('INFO', message, data);
    }

    static warn(message: string, data?: unknown): void {
        Logger.write('WARN', message, data);
    }

    static error(message: string, data?: unknown): void {
        Logger.write('ERROR', message, data);
    }
}