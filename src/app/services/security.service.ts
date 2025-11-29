import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class SecurityService {
  private apiKey = 'your-api-key-12345';
  private hmacSecret = 'abcdefghijklmnopqrstuvwxyz123456'; // 32 bytes
  private encryptionKey = '12345678901234567890123456789012'; // 32 bytes

  // Chiffrement compatible avec Spring Boot
  encrypt(data: any): string {
    try {
      // Convertir l'objet en JSON string
      const jsonString = JSON.stringify(data);

      // Chiffrer avec AES et mode ECB
      const encrypted = CryptoJS.AES.encrypt(jsonString, CryptoJS.enc.Utf8.parse(this.encryptionKey), {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7
      });

      // Retourner en Base64
      return encrypted.toString();
    } catch (error) {
      console.error('Encryption error:', error);
      throw new Error('Encryption failed');
    }
  }

  // Déchiffrement compatible
  decrypt(encryptedData: any): any {
    console.log('encryptedData', encryptedData)
    try {
      // Déchiffrer avec les mêmes paramètres
      const decrypted = CryptoJS.AES.decrypt(encryptedData.data, CryptoJS.enc.Utf8.parse(this.encryptionKey), {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7
      });

      // Convertir en string UTF-8
      const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);
      console.log('decryptedString', decryptedString);

      if (!decryptedString) {
        throw new Error('Decryption resulted in empty string');
      }

      return JSON.parse(decryptedString);
    } catch (error) {
      console.error('Decryption error:', error);
      throw new Error('Decryption failed: ' + error);
    }
  }

  // Génération de signature HMAC
  generateSignature(timestamp: number, encryptedData: string): string {
    const message = `${timestamp}.${encryptedData}.${this.apiKey}`;
    return CryptoJS.HmacSHA256(message, this.hmacSecret).toString();
  }

  // Préparation des données sécurisées
  prepareSecureData(data: any): { payload: any; headers: any } {
    const timestamp = Date.now();
    const encryptedData = this.encrypt(data);
    const signature = this.generateSignature(timestamp, encryptedData);

    const payload = {
      data: encryptedData,
      timestamp: timestamp
    };

    const headers = {
      'X-API-Key': this.apiKey,
      'X-Signature': signature,
      'X-Timestamp': timestamp.toString(),
      'Content-Type': 'application/json'
    };

    return { payload, headers };
  }
}
