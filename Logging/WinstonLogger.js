import { createLogger, format, transports } from "winston";

const logr = createLogger({
  level: "info",
  format: format.combine(
    format.json(),
    format.timestamp()
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: "mylogs.log" })
  ]
});

//logr.info("This is my first log");
//logr.info("This is second log");

export default logr;