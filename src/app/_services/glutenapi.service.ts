import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { TopicGroup, GMapsPin, IpAddressData, PinSummary, PinTopicDetailDTO, GroupData, PinHighlight, PinExtraDTO, CityDTO } from "../_model/model";
import { catchError, map } from 'rxjs';
import { EMPTY, Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { decodeGroupsProtobuf, decodePinDetailsProtobuf, decodePinsExtraInfoProtobuf, decodePinsProtobuf } from './pin-protobuf';

@Injectable({ providedIn: 'root' })
export class GlutenApiService {
    private document = inject(DOCUMENT);

    httpOptions = {
        headers: new HttpHeaders({})//'Content-Type': 'application/json'
    };

    httpOptionsNoCache = {
        headers: new HttpHeaders({
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
        })
    };

    httpOptionsPost = {
        headers: new HttpHeaders({
            "Content-Type": "application/json",
            "Accept": "application/json"
        })
    };

    constructor(
        private http: HttpClient
    ) { }

    private handleError<T>(operation = 'operation', result?: T) {
        return (error: any): Observable<T> => {

            // TODO: send the error to remote logging infrastructure
            console.error(error); // log to console instead

            // Let the app keep running by returning an empty result.
            return of(result as T);
        };
    }

    private handleErrorServerLog<T>(operation = 'operation', result?: T) {
        return (error: any): Observable<T> => {

            // TODO: send the error to remote logging infrastructure
            console.error(error); // log to console instead
            this.postLog({ operation: operation, error: error }).subscribe();

            // Let the app keep running by returning an empty result.
            return of(result as T);
        };
    }

    // Dev
    baseUrl = environment.apiUrl;
    // Prod
    //baseUrl = "https://thegfshire.azurewebsites.net";
    // Local
    //baseUrl = "http://localhost:7121";
    // Mordor
    //baseUrl = "https://localhost:7125";


    // Returns only info needed for the map
    getPins(country: string): Observable<TopicGroup[]> {
        return this.http.get<TopicGroup[]>(this.baseUrl + "/api/Pin?country=" + encodeURIComponent(country), this.httpOptions)
            .pipe(catchError(this.handleErrorServerLog<TopicGroup[]>(`getPin id=${country}`)));
    }

    getPinsProtobuf(country: string): Observable<TopicGroup[]> {
        return this.http.get(this.baseUrl + "/api/PinProtoBuf?country=" + encodeURIComponent(country), {
            ...this.httpOptions,
            responseType: 'arraybuffer'
        })
            .pipe(
                map(decodePinsProtobuf),
                catchError(this.handleErrorServerLog<TopicGroup[]>(`getPinsProtobuf id=${country}`))
            );
    }

    // Returns top interesting pins for a city
    getCity(cityName: string): Observable<CityDTO> {
        return this.http.get<CityDTO>(this.baseUrl + "/api/city?city=" + encodeURIComponent(cityName), this.httpOptions)
            .pipe(catchError(this.handleErrorServerLog<CityDTO>(`getCity id=${cityName}`)));
    }

    // Returns interesting pins
    getPinHightlight(country: string): Observable<PinHighlight[]> {
        return this.http.get<PinHighlight[]>(this.baseUrl + "/api/PinHighlight?country=" + encodeURIComponent(country), this.httpOptions)
            .pipe(catchError(this.handleErrorServerLog<PinHighlight[]>(`getPinHightlight id=${country}`)));
    }

    // Returns details needed for the side bar
    getPinDetails(pinId: number, language: string): Observable<PinTopicDetailDTO[]> {
        return this.http.get<PinTopicDetailDTO[]>(this.baseUrl + "/api/PinDetail?pinid=" + pinId + "&language=" + language, this.httpOptions)
            .pipe(catchError(this.handleErrorServerLog<PinTopicDetailDTO[]>(`getPinDetails pinId=${pinId},language=${language}`)));
    }

    getPinDetailsProtobuf(pinId: number, language: string): Observable<PinTopicDetailDTO[]> {
        return this.http.get(this.baseUrl + "/api/PinDetailProtoBuf?pinid=" + pinId + "&language=" + encodeURIComponent(language), {
            ...this.httpOptions,
            responseType: 'arraybuffer'
        })
            .pipe(
                map(decodePinDetailsProtobuf),
                catchError(this.handleErrorServerLog<PinTopicDetailDTO[]>(`getPinDetailsProtobuf pinId=${pinId},language=${language}`))
            );
    }

    // Returns details needed for the list view
    getPinDetailsCountry(country: string): Observable<PinTopicDetailDTO[]> {
        return this.http.get<PinTopicDetailDTO[]>(this.baseUrl + "/api/PinDetail?country=" + encodeURIComponent(country), this.httpOptions)
            .pipe(catchError(this.handleErrorServerLog<PinTopicDetailDTO[]>(`getPinDetails id=${country}`)));
    }

    getPinDetailsCountryProtobuf(country: string): Observable<PinTopicDetailDTO[]> {
        return this.http.get(this.baseUrl + "/api/PinDetailProtoBuf?country=" + encodeURIComponent(country), {
            ...this.httpOptions,
            responseType: 'arraybuffer'
        })
            .pipe(
                map(decodePinDetailsProtobuf),
                catchError(this.handleErrorServerLog<PinTopicDetailDTO[]>(`getPinDetailsCountryProtobuf id=${country}`))
            );
    }

    tryGetPinDetailsCountryFromCache(country: string): Promise<PinTopicDetailDTO[]> {
        return fetch(this.baseUrl + "/api/PinDetail?country=" + encodeURIComponent(country), {
            cache: 'only-if-cached',
            mode: 'same-origin'
        })
            .then(response => {
                if (!response.ok) {
                }
                return response.json() as Promise<PinTopicDetailDTO[]>;
            })
    }


    // Use IP address to center the map
    getLocation(country: string): Observable<IpAddressData> {
        return this.http.get<IpAddressData>(this.baseUrl + "/api/GetLocation", this.httpOptions)
            .pipe(catchError(this.handleErrorServerLog<IpAddressData>(`getLocation id=${country}`)));
    }

    // Get pins sourced from GM
    getGMPin(country: string): Observable<GMapsPin[]> {
        return this.http.get<GMapsPin[]>(this.baseUrl + "/api/GMapsPin?country=" + encodeURIComponent(country), this.httpOptions)
            .pipe(catchError(this.handleErrorServerLog<GMapsPin[]>(`getGMPin id=${country}`)));
    }

    // Log errors to the database
    postLog(message: any): Observable<any> {
        const userAgent = this.document.defaultView?.navigator.userAgent ?? '';
        if (/googlebot/i.test(userAgent)) {
            return EMPTY;
        }

        return this.http.post(this.baseUrl + "/api/Log", JSON.stringify({ message }), this.httpOptionsPost);
    }

    getGroups(): Observable<GroupData[]> {
        return this.http.get<GroupData[]>(this.baseUrl + "/api/Groups", this.httpOptions)
            .pipe(catchError(this.handleErrorServerLog<GroupData[]>(`getGroups`)));
    }

    getGroupsProtobuf(): Observable<GroupData[]> {
        return this.http.get(this.baseUrl + "/api/GroupsProtoBuf", {
            ...this.httpOptions,
            responseType: 'arraybuffer'
        })
            .pipe(
                map(decodeGroupsProtobuf),
                catchError(this.handleErrorServerLog<GroupData[]>(`getGroupsProtobuf`))
            );
    }

    getPinsExtraInfo(): Observable<PinExtraDTO> {
        return this.http.get<PinExtraDTO>(this.baseUrl + "/api/PinExtra", this.httpOptions)
            .pipe(catchError(this.handleErrorServerLog<PinExtraDTO>(`getPinExtra`)));
    }

    getPinsExtraInfoProtobuf(): Observable<PinExtraDTO> {
        return this.http.get(this.baseUrl + "/api/PinExtraProtoBuf", {
            ...this.httpOptions,
            responseType: 'arraybuffer'
        })
            .pipe(
                map(decodePinsExtraInfoProtobuf),
                catchError(this.handleErrorServerLog<PinExtraDTO>(`getPinsExtraInfoProtobuf`))
            );
    }

}