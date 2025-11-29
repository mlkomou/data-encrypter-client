import { Injectable } from '@angular/core';
import { SecureHttpService } from './secure-http.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private secureHttp: SecureHttpService) {}

  // Envoi de données utilisateur sécurisées
  createUser(userData: any) {
    const sensitiveData = {
      firstname: userData.firstname,
      lastname: userData.lastname,
      address: userData.address,
    };

    return this.secureHttp.securePost('/users', sensitiveData);
  }

  // Récupération de données sécurisées
  getUserProfile(userId: string) {
    return this.secureHttp.secureGet(`/users/${userId}`);
  }

  // Mise à jour sécurisée
  updateUser(userId: string, userData: any) {
    return this.secureHttp.securePut(`/users/${userId}`, userData);
  }
}
