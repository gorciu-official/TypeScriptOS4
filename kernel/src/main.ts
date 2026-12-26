import { print } from "jsos:intrinsics";
import "./internal/limine";

type AnsiSequenceName = "clear-screen";

const ansi: Record<AnsiSequenceName, string> = {
    "clear-screen": "\x1b[2J"
};

// for some reason limine does not clear serial before handling it to 
// the kernel so we need to clear it for it not to be ugly 
print(ansi["clear-screen"]);

for (;;)
    print("meow\n");
