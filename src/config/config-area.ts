import type { ConfigAccessory } from "./config-accessory";

export interface ConfigArea extends ConfigAccessory {
	accessory: "security";

	userCode?: string;
}
