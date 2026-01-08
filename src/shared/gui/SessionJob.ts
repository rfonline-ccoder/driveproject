import { langStringDefault } from "../lang/index";
export interface SessionJobMenuConfig {
    NameLarge: string,
    NameThin: string,
    Description: string,
    DescriptionItems: { UpperText: string, LowerText: string, Image: string }[]
    RightImage: string
}

export interface SessionInfo {
    Id: number,
    Name: string,
    IsProtected: boolean
}

export interface SessionPlayer {
    Id: number,
    Name: string,
    IsReady: boolean,
    IsOwner?: boolean
}

export const MenuConfigs = new Map<string, SessionJobMenuConfig>([
    [
        "firefighter",
        {
            NameLarge: langStringDefault("gui.SessionJob.87b37ed02138c8fb6e4344669bbd7f2c"), NameThin: langStringDefault("gui.SessionJob.4150da24f25929a21165018d38467172"),
            Description: langStringDefault("gui.SessionJob.e215fcb11f73215fc4ce8b5012b8c23e"),
            RightImage: "firefighter-right-new",
            DescriptionItems: [
                { UpperText: langStringDefault("gui.SessionJob.3795dac47511f7dc1c374a332b285e90"), LowerText: langStringDefault("gui.SessionJob.4711a6ecf5bdf828b30f073745506227"), Image: "flat-icon-1" },
                { UpperText: langStringDefault("gui.SessionJob.2fc4bf2f30c8ef5ba67f4a07f0c1509a"), LowerText: langStringDefault("gui.SessionJob.e00fe47c461e72162b20c6698253b6f0"), Image: "flat-icon-2" },
                { UpperText: langStringDefault("gui.SessionJob.fbf295b387edd72729bc30d8cf06bcf8"), LowerText: langStringDefault("gui.SessionJob.a015091aa2a20b23bab7f1d0b4bfed26"), Image: "firefighter-small" }
            ]
        }
    ]
]);