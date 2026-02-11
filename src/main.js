import { logger } from "./application/logging.js";
import { web } from "./application/web.js";
import dotenv from "dotenv";
dotenv.config({ quiet: true });
web.listen(3000, () => {
  logger.info("App start");
});
