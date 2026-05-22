// src/types/party.ts
export interface VIPGuest {
  id: string;
  name: string;
  clearanceLevel: 'Secret' | 'Top Secret' | 'Imperial';
  hasSecretEmblem: boolean;
}

export interface CipherState {
  plainText: string;
  shiftValue: number;
  encryptedText: string;
}
