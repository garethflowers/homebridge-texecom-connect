import type { PlatformConfig } from "homebridge";

import type { ConfigArea } from "./config-area";
import type { ConfigZone } from "./config-zone";

export interface Config extends PlatformConfig {
	areas: readonly ConfigArea[];

	host: string;

	port: number;

	zones: readonly ConfigZone[];
}
