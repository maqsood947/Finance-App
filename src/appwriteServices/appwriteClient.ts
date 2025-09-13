import { ID, Account, Client, Avatars, Databases } from 'appwrite';

const APPWRITE_ENDPOINT: string = 'https://cloud.appwrite.io/v1';
const APPWRITE_PROJECT_ID: string = '684fd817001264c81cc5';

export const client = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client);

export type CreateDocument = {
  title: string;
  date: Date;
  description: string;
  category: string;
  amount: number;
};
