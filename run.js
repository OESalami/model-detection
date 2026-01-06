import fs from "fs";
import path from "path";
import { detectImage } from "./detectImage.js";

const imagesDir = "./images";

const files = fs.readdirSync(imagesDir);

for (const file of files) {
  const imagePath = path.join(imagesDir, file);
  await detectImage(imagePath, file);
}
