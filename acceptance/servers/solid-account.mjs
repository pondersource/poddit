import { tmpdir } from "node:os";
import { join } from "node:path";

export const folder = join(tmpdir(), "poddit-acceptance-solid");
export const account = {
  email: "poddit@example.invalid",
  password: "disposable-test-password",
};
