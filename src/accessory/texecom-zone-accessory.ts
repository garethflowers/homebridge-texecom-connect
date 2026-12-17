import type { ConfigZone } from "../config/config-zone";

import { TexecomAccessory } from "./texecom-accessory";

export abstract class TexecomZoneAccessory extends TexecomAccessory<ConfigZone> {}
