import { ID, Account, Client } from 'appwrite';
import Snackbar from 'react-native-snackbar';

const appwriteClient = new Client();
const APPWRITE_ENDPOINT: string = 'https://cloud.appwrite.io/v1';
const APPWRITE_PROJECT_ID: string = '684fd817001264c81cc5';

type CreateUserAccount = {
  email: string;
  password: string;
  name: string;
};

type LoginUserAccount = {
  email: string;
  password: string;
};

class AppwriteService {
  account;
  constructor() {
    console.log('Initializing Appwrite with endpoint:', APPWRITE_ENDPOINT); 
    console.log('Project ID:', APPWRITE_PROJECT_ID); 

    if (!APPWRITE_ENDPOINT || !APPWRITE_PROJECT_ID) {
      throw new Error('Appwrite endpoint or project ID is missing. Check your .env file.');
    }

    appwriteClient
      .setEndpoint(APPWRITE_ENDPOINT)
      .setProject(APPWRITE_PROJECT_ID);

    this.account = new Account(appwriteClient);
  }

async createAccount({ email, password, name }: CreateUserAccount) {
  try {
    const userAccount = await this.account.create(
      ID.unique(),
      email,
      password,
      name
    );

    if (userAccount) {
      return await this.login({ email, password });
    }
    return userAccount;
  } catch (error) {
    Snackbar.show({
      text: String(error),
      duration: Snackbar.LENGTH_LONG,
    });
    console.log('Appwrite service :: createAccount() ::', JSON.stringify(error, null, 2));
    throw error; 
  }
}

  async login({ email, password }: LoginUserAccount) {
    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      Snackbar.show({
        text: String(error),
        duration: Snackbar.LENGTH_LONG,
      });
      console.log('Appwrite service :: login() ::', error);
    }
  }

  async getCurrentUser() {
    try {
      
      return await this.account.get();
      
    } catch (error) {
      console.log('Appwrite service :: getCurrentUser() ::', error);
    }
  }

  async logout() {
    try {
      return await this.account.deleteSession('current');
    } catch (error) {
      console.log('Appwrite service :: logout() ::', error);
    }
  }
}

export default AppwriteService;