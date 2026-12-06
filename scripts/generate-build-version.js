#!/usr/bin/env node

import fs from "fs";
import { v4 as uuidv4 } from "uuid";

const appVersion = uuidv4();

const jsonData = {
  version: appVersion,
  built_at: new Date().toISOString(),
  // Set in GitHub Actions; omitted elsewhere
  commit: process.env.GITHUB_SHA,
  ref: process.env.GITHUB_REF,
};

const jsonContent = JSON.stringify(jsonData);

fs.writeFile(
  "./public/build-meta.json",
  jsonContent,
  { flag: "w+", encoding: "utf8" },
  (err) => {
    if (err) {
      console.error(err);
      process.exitCode = 1;
    }
  },
);
