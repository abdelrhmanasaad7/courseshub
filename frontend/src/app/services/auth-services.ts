import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { tap } from 'rxjs/operators';

@Injectable({
    providedIn :'root',
})
export class AuthServices {

    private apiUrl='http://localhost:4000/auth';
    
    currentUser = signal<any>(null);
    isLoggedIn = signal<boolean>(false);
    isCheckingAuth = signal<boolean>(true);

    constructor(private http :HttpClient){
        this.checkLoginStatus();
    }

    checkLoginStatus() {
        const token = this.gettoken();
        if (token) {
            this.isCheckingAuth.set(true);
            this.getProfile().subscribe({
                next: () => {
                    this.isCheckingAuth.set(false);
                },
                error: () => {
                    this.logout();
                    this.isCheckingAuth.set(false);
                }
            });
        } else {
            this.isCheckingAuth.set(false);
        }
    }

    register(data : any){
        return this.http.post(`${this.apiUrl}/register`, data);
    }

    login(data : any){
        return this.http.post<any>(`${this.apiUrl}/login`, data).pipe(
            tap((res) => {
                if (res.token) {
                    this.savetoken(res.token);
                    if (res.user) {
                        this.currentUser.set(res.user);
                        this.isLoggedIn.set(true);
                        this.isCheckingAuth.set(false);
                    } else {
                        this.checkLoginStatus();
                    }
                }
            })
        );
    }

    getProfile() {
        return this.http.get(`${this.apiUrl}/me`).pipe(
            tap((user: any) => {
                this.currentUser.set(user);
                this.isLoggedIn.set(true);
            })
        );
    }

    savetoken(token : string){
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                localStorage.setItem("token",token);
            }
        } catch (e) {
            console.error('localStorage.setItem error:', e);
        }
    }

    gettoken(){
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                return localStorage.getItem("token");
            }
        } catch (e) {
            console.error('localStorage.getItem error:', e);
        }
        return null;
    }

    logout(){
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                localStorage.removeItem("token");
            }
        } catch (e) {
            console.error('localStorage.removeItem error:', e);
        }
        this.currentUser.set(null);
        this.isLoggedIn.set(false);
        this.isCheckingAuth.set(false);
    }

}