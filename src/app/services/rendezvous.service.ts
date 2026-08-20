import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { RendezVous, RendezVousRequest, Statistiques } from "../models/rendezvous.model";

@Injectable({ providedIn: 'root' })
export class RendezVousService {
  private readonly baseUrl = `${environment.apiUrl}/rendezvous`;

  constructor(private http: HttpClient) {}

  creer(rdv: RendezVousRequest): Observable<RendezVous> {
    return this.http.post<RendezVous>(this.baseUrl, rdv);
  }

  listerTous(): Observable<RendezVous[]> {
    return this.http.get<RendezVous[]>(this.baseUrl);
  }

  modifier(id: number, rdv: RendezVousRequest): Observable<RendezVous> {
    return this.http.put<RendezVous>(`${this.baseUrl}/${id}`, rdv);
  }

  annuler(id: number): Observable<RendezVous> {
    return this.http.put<RendezVous>(`${this.baseUrl}/${id}/annuler`, {});
  }

  statistiques(): Observable<Statistiques> {
    return this.http.get<Statistiques>(`${this.baseUrl}/statistiques`);
  }
}