import { rmSync } from "node:fs";
import { join } from "node:path";
import { Logger } from "../utils/logger";

/**
 * Global setup: removes Allure results left behind by a previous run, so the generated
 * report only contains the current run.
 *
 * `allure-playwright` resolves its `resultsDir` option (`./allure-results`) against the
 * process working directory, so the same base is used here to guarantee both point at
 * the same folder.
 */
export default function clearAllureResults() {
    const resultsDir = join(process.cwd(), "allure-results");
    rmSync(resultsDir, { recursive: true, force: true });
    Logger.info(`[globalSetup] Cleared previous Allure results: ${resultsDir}`);
}