import { Observable } from "rxjs";
import { Hopital, HopitalRequest } from "../models/hopital.model";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class HopitalService {
  private readonly baseUrl = `${environment.apiUrl}/hopitaux`;

  constructor(private http: HttpClient) {}

  creer(hopital: HopitalRequest): Observable<Hopital> {
    return this.http.post<Hopital>(this.baseUrl, hopital);
  }

  listerTous(): Observable<Hopital[]> {
    return this.http.get<Hopital[]>(this.baseUrl);
  }

  trouverParId(id: number): Observable<Hopital> {
    return this.http.get<Hopital>(`${this.baseUrl}/${id}`);
  }

  hopitauxDisponibles(patientId: number): Observable<Hopital[]> {
    return this.http.get<Hopital[]>(`${this.baseUrl}/disponibles/${patientId}`);
  }
}