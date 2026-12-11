import * as protobuf from 'protobufjs';
import { decodePinDetailsProtobuf, decodePinsProtobuf } from './pin-protobuf';

describe('decodePinsProtobuf', () => {
    it('decodes the protobuf pin list into TopicGroup map pins', () => {
        const pin = protobuf.Writer.create()
            .uint32(8).int32(42)
            .uint32(17).double(151.2093)
            .uint32(25).double(-33.8688)
            .uint32(34).string('Cafe')
            .uint32(42).string('Cafe')
            .uint32(48).bool(true)
            .uint32(56).bool(false)
            .uint32(64).int32(7)
            .finish();
        const response = protobuf.Writer.create()
            .uint32(10).uint32(pin.length).raw(pin)
            .finish();

        const pins = decodePinsProtobuf(response.buffer.slice(
            response.byteOffset,
            response.byteOffset + response.byteLength
        ));

        expect(pins[0]).toEqual(jasmine.objectContaining({
            pinId: 42,
            geoLongitude: 151.2093,
            geoLatitude: -33.8688,
            label: 'Cafe',
            restaurantType: 'Cafe',
            isC: true,
            isTC: false,
            oId: 7
        }));
    });

    it('returns an empty list for an empty protobuf pin list', () => {
        expect(decodePinsProtobuf(new ArrayBuffer(0))).toEqual([]);
    });
});

describe('decodePinDetailsProtobuf', () => {
    it('decodes detail fields and nested topic timestamps', () => {
        const topic = protobuf.Writer.create()
            .uint32(10).string('group')
            .uint32(18).string('link')
            .uint32(26).string('Title')
            .uint32(32).int64(1700000000000)
            .finish();
        const detail = protobuf.Writer.create()
            .uint32(8).int32(42)
            .uint32(18).string('Description')
            .uint32(26).string('Australia')
            .uint32(34).uint32(topic.length).raw(topic)
            .uint32(42).string('https://maps.example/42')
            .uint32(50).string('Cafe')
            .uint32(58).string('$')
            .uint32(66).string('4.5')
            .uint32(72).bool(true)
            .uint32(80).bool(false)
            .uint32(90).string('9-5')
            .uint32(96).int32(12)
            .uint32(106).string('facebook')
            .finish();
        const response = protobuf.Writer.create()
            .uint32(10).uint32(detail.length).raw(detail)
            .finish();
        const data = response.buffer.slice(response.byteOffset, response.byteOffset + response.byteLength);

        const details = decodePinDetailsProtobuf(data);

        expect(details[0]).toEqual(jasmine.objectContaining({
            pinId: 42,
            description: 'Description',
            country: 'Australia',
            topics: [jasmine.objectContaining({
                gId: 'group',
                lId: 'link',
                shortTitle: 'Title',
                postCreated: new Date(1700000000000)
            })],
            mapsLink: 'https://maps.example/42',
            restaurantType: 'Cafe',
            price: '$',
            stars: '4.5',
            isC: true,
            isTC: false,
            oh: '9-5',
            rc: 12,
            fb: 'facebook'
        }));
    });
});
