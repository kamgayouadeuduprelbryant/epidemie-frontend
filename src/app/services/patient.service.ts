import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Patient, PatientRequest } from "../models/patient.model";

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly baseUrl = `${environment.apiUrl}/patients`;

  constructor(private http: HttpClient) {}

  creer(patient: PatientRequest): Observable<Patient> {
    return this.http.post<Patient>(this.baseUrl, patient);
  }

  listerTous(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.baseUrl);
  }

  trouverParId(id: number): Observable<Patient> {
    return this.http.get<Patient>(`${this.baseUrl}/${id}`);
  }
}
                                                