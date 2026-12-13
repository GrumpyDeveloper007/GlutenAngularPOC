import * as protobuf from 'protobufjs';
import { DayOpeningTimesDTO, GroupData, PinExtraDTO, PinOpeningTimesDTO, PinTopicDetailDTO, Topic, TopicGroup } from '../_model/model';

interface PinTopicProto {
    PinId?: number;
    GeoLongitude?: number;
    GeoLatitude?: number;
    Label?: string;
    RestaurantType?: string;
    IsC?: boolean;
    IsTC?: boolean;
    OId?: number;
}

interface PinTopicListProto {
    items?: PinTopicProto[];
}

interface PinLinkProto {
    GId?: string;
    LId?: string;
    ShortTitle?: string;
    PostCreatedUnixMilliseconds?: number | protobuf.Long;
}

interface PinTopicDetailProto {
    PinId?: number;
    Description?: string;
    Country?: string;
    Topics?: PinLinkProto[];
    MapsLink?: string;
    RestaurantType?: string;
    Price?: string;
    Stars?: string;
    IsC?: boolean;
    IsTC?: boolean;
    Oh?: string;
    Rc?: number;
    Fb?: string;
}

interface PinTopicDetailListProto {
    items?: PinTopicDetailProto[];
}

interface GroupProto {
    Name?: string;
    GroupId?: string;
    Country?: string;
    TotalPins?: number;
    GeoLatitudeMin?: number;
    GeoLongitudeMin?: number;
    GeoLatitudeMax?: number;
    GeoLongitudeMax?: number;
}

interface GroupListProto {
    items?: GroupProto[];
}

interface DayOpeningTimesProto {
    Id?: number;
    BO?: number;
    BC?: number;
    LO?: number;
    LC?: number;
    DO?: number;
    DC?: number;
}

interface PinOpeningTimesProto {
    Id?: number;
    M?: number;
    T?: number;
    W?: number;
    Th?: number;
    F?: number;
    S?: number;
    Su?: number;
}

interface PinExtraProto {
    Do?: DayOpeningTimesProto[];
    Po?: PinOpeningTimesProto[];
}

const pinTopicListType = protobuf.Root.fromJSON({
    nested: {
        TheShire: {
            nested: {
                Model: {
                    nested: {
                        List_PinTopicDTO: {
                            fields: {
                                items: { rule: 'repeated', type: 'PinTopicDTO', id: 1 }
                            }
                        },
                        PinTopicDTO: {
                            fields: {
                                PinId: { type: 'int32', id: 1 },
                                GeoLongitude: { type: 'double', id: 2 },
                                GeoLatitude: { type: 'double', id: 3 },
                                Label: { type: 'string', id: 4 },
                                RestaurantType: { type: 'string', id: 5 },
                                IsC: { type: 'bool', id: 6 },
                                IsTC: { type: 'bool', id: 7 },
                                OId: { type: 'int32', id: 8 }
                            }
                        }
                    }
                }
            }
        }
    }
}).lookupType('TheShire.Model.List_PinTopicDTO');

const pinTopicDetailListType = protobuf.Root.fromJSON({
    nested: {
        TheShire: {
            nested: {
                Model: {
                    nested: {
                        List_PinTopicDetailDTO: {
                            fields: {
                                items: { rule: 'repeated', type: 'PinTopicDetailDTO', id: 1 }
                            }
                        },
                        PinTopicDetailDTO: {
                            fields: {
                                PinId: { type: 'int32', id: 1 },
                                Description: { type: 'string', id: 2 },
                                Country: { type: 'string', id: 3 },
                                Topics: { rule: 'repeated', type: 'PinLinkInfoDTO', id: 4 },
                                MapsLink: { type: 'string', id: 5 },
                                RestaurantType: { type: 'string', id: 6 },
                                Price: { type: 'string', id: 7 },
                                Stars: { type: 'string', id: 8 },
                                IsC: { type: 'bool', id: 9 },
                                IsTC: { type: 'bool', id: 10 },
                                Oh: { type: 'string', id: 11 },
                                Rc: { type: 'int32', id: 12 },
                                Fb: { type: 'string', id: 13 }
                            }
                        },
                        PinLinkInfoDTO: {
                            fields: {
                                GId: { type: 'string', id: 1 },
                                LId: { type: 'string', id: 2 },
                                ShortTitle: { type: 'string', id: 3 },
                                PostCreatedUnixMilliseconds: { type: 'int64', id: 4 }
                            }
                        }
                    }
                }
            }
        }
    }
}).lookupType('TheShire.Model.List_PinTopicDetailDTO');

const groupListType = protobuf.Root.fromJSON({
    nested: {
        TheShire: {
            nested: {
                Model: {
                    nested: {
                        List_GroupDTO: {
                            fields: {
                                items: { rule: 'repeated', type: 'GroupDTO', id: 1 }
                            }
                        },
                        GroupDTO: {
                            fields: {
                                Name: { type: 'string', id: 1 },
                                GroupId: { type: 'string', id: 2 },
                                Country: { type: 'string', id: 3 },
                                TotalPins: { type: 'int32', id: 4 },
                                GeoLatitudeMin: { type: 'double', id: 5 },
                                GeoLongitudeMin: { type: 'double', id: 6 },
                                GeoLatitudeMax: { type: 'double', id: 7 },
                                GeoLongitudeMax: { type: 'double', id: 8 }
                            }
                        }
                    }
                }
            }
        }
    }
}).lookupType('TheShire.Model.List_GroupDTO');

const pinExtraType = protobuf.Root.fromJSON({
    nested: {
        TheShire: {
            nested: {
                Model: {
                    nested: {
                        PinExtraDTO: {
                            fields: {
                                Do: { rule: 'repeated', type: 'DayOpeningTimesDTO', id: 1 },
                                Po: { rule: 'repeated', type: 'PinOpeningTimesDTO', id: 2 }
                            }
                        },
                        DayOpeningTimesDTO: {
                            fields: {
                                Id: { type: 'int32', id: 1 },
                                BO: { type: 'int32', id: 2 },
                                BC: { type: 'int32', id: 3 },
                                LO: { type: 'int32', id: 4 },
                                LC: { type: 'int32', id: 5 },
                                DO: { type: 'int32', id: 6 },
                                DC: { type: 'int32', id: 7 }
                            }
                        },
                        PinOpeningTimesDTO: {
                            fields: {
                                Id: { type: 'int32', id: 1 },
                                M: { type: 'int32', id: 2 },
                                T: { type: 'int32', id: 3 },
                                W: { type: 'int32', id: 4 },
                                Th: { type: 'int32', id: 5 },
                                F: { type: 'int32', id: 6 },
                                S: { type: 'int32', id: 7 },
                                Su: { type: 'int32', id: 8 }
                            }
                        }
                    }
                }
            }
        }
    }
}).lookupType('TheShire.Model.PinExtraDTO');

export function decodePinsProtobuf(data: ArrayBuffer): TopicGroup[] {
    const decoded = pinTopicListType.decode(new Uint8Array(data)) as PinTopicListProto;
    return (decoded.items ?? []).map(pin => ({
        pinId: pin.PinId ?? 0,
        geoLongitude: pin.GeoLongitude ?? 0,
        geoLatitude: pin.GeoLatitude ?? 0,
        label: pin.Label ?? '',
        restaurantType: pin.RestaurantType,
        isC: pin.IsC,
        isTC: pin.IsTC,
        oId: pin.OId
    } as TopicGroup));
}

function int64ToNumber(value: number | protobuf.Long): number {
    if (typeof value === 'number') {
        return value;
    }

    return (value.low >>> 0) + value.high * 0x100000000;
}

export function decodePinDetailsProtobuf(data: ArrayBuffer): PinTopicDetailDTO[] {
    const details = pinTopicDetailListType.decode(new Uint8Array(data)) as PinTopicDetailListProto;

    return (details.items ?? []).map(detail => ({
        pinId: detail.PinId ?? 0,
        description: detail.Description,
        country: detail.Country ?? '',
        topics: (detail.Topics ?? []).map(topic => ({
            gId: topic.GId,
            lId: topic.LId,
            shortTitle: topic.ShortTitle,
            postCreated: topic.PostCreatedUnixMilliseconds === undefined
                ? undefined
                : new Date(int64ToNumber(topic.PostCreatedUnixMilliseconds))
        } as Topic)),
        mapsLink: detail.MapsLink,
        restaurantType: detail.RestaurantType,
        price: detail.Price,
        stars: detail.Stars,
        isC: detail.IsC,
        isTC: detail.IsTC,
        oh: detail.Oh,
        rc: detail.Rc ?? 0,
        fb: detail.Fb
    } as PinTopicDetailDTO));
}

export function decodeGroupsProtobuf(data: ArrayBuffer): GroupData[] {
    const groups = groupListType.decode(new Uint8Array(data)) as GroupListProto;

    return (groups.items ?? []).map(group => ({
        name: group.Name ?? '',
        groupId: group.GroupId ?? '',
        country: group.Country ?? '',
        totalPins: group.TotalPins ?? 0,
        geoLatitudeMin: group.GeoLatitudeMin ?? 0,
        geoLongitudeMin: group.GeoLongitudeMin ?? 0,
        geoLatitudeMax: group.GeoLatitudeMax ?? 0,
        geoLongitudeMax: group.GeoLongitudeMax ?? 0,
        selected: false,
        localPins: 0,
        outsideGeo: false
    }));
}

export function decodePinsExtraInfoProtobuf(data: ArrayBuffer): PinExtraDTO {
    const extra = pinExtraType.decode(new Uint8Array(data)) as PinExtraProto;

    return {
        do: (extra.Do ?? []).map(day => ({
            id: day.Id ?? 0,
            bo: day.BO ?? null,
            bc: day.BC ?? null,
            lo: day.LO ?? null,
            lc: day.LC ?? null,
            do: day.DO ?? null,
            dc: day.DC ?? null
        } as DayOpeningTimesDTO)),
        po: (extra.Po ?? []).map(pin => ({
            id: pin.Id ?? 0,
            m: pin.M ?? 0,
            t: pin.T ?? 0,
            w: pin.W ?? 0,
            th: pin.Th ?? 0,
            f: pin.F ?? 0,
            s: pin.S ?? 0,
            su: pin.Su ?? 0
        } as PinOpeningTimesDTO))
    };
}
