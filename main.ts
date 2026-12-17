// A kitchen-scale cold brew concentrate card, printed as one short recipe.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class BrewCard {
  private coffeeGrams = 80;
  private waterGrams = 640;
  private steepHours = 16;

  private ratioLabel(): string {
    return `1:${this.waterGrams / this.coffeeGrams}`;
  }

  render(): string {
    const head = `${this.coffeeGrams}g coarse breadcrumb coffee + ${this.waterGrams}g cold water (${this.ratioLabel()})`;
    const steep = `stir, steep ${this.steepHours}h room-temp, paper-filter, chill`;
    const serve = "Dilute 1:2 over ice";
    const secret = "Secret: never squeeze grounds\u2014bitterness hides there.";
    return `${head}; ${steep}. ${serve}. ${secret}`;
  }
}

const card = new BrewCard();
const recipe = card.render();
if (recipe.length > 180) {
  throw new Error(`recipe too long: ${recipe.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
console.log(`characters: ${recipe.length}`);
