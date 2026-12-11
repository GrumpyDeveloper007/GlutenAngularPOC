import * as protobuf from 'protobufjs';
import { PinTopicDetailDTO, Topic, TopicGroup } from '../_model/model';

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
