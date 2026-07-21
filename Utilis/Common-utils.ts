import CryptoJS from 'crypto-js';

export default class {
  private secretKey: string;

  constructor() {
    if (!process.env.SECRET_KEY) {
      throw new Error("please provide secret key while starting execution");
    }
    this.secretKey = process.env.SECRET_KEY;
  }

  public encryptData(data: string) {
    const encrypted = CryptoJS.AES.encrypt(data, this.secretKey);
    // preserve salt/iv using OpenSSL format
    return encrypted.toString(CryptoJS.format.OpenSSL);
  }

  public decryptData(encData: string) {
    if (!encData) throw new Error("No encrypted data provided");
    const decrypted = CryptoJS.AES.decrypt(encData, this.secretKey);
    return decrypted.toString(CryptoJS.enc.Utf8);
  }
}
