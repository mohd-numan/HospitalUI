
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Branch {
  branchId: number;
  branchName: string;
  branchDescription: string;
  address: string;
  hospitalId: number;
  hospitalName: string | null;
}

export interface NewBranch {
  branchName: string;
  branchDescription: string;
  address: string;
  hospitalId: number;
}

export interface Hospital {

  hospitalId:number;
  hospitalName:string;
}


@Injectable({
  providedIn: 'root'
})
export class BranchService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7094/api/branches';

  getBranches(): Observable<Branch[]> {
    return this.http.get<Branch[]>(this.apiUrl);
  }

  
getHospitals(): Observable<Hospital[]> {
  return this.http.get<Hospital[]>('https://localhost:7094/api/hospitals');
}

    addBranch(branch: NewBranch): Observable<Branch> {
    return this.http.post<Branch>(this.apiUrl, branch);
  }

  updateBranch(branchId: number, branch: NewBranch): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${branchId}`, branch);
  }

  
deleteBranch(branchId: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${branchId}`);
}
}
