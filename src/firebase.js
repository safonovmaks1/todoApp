import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// Your web app's Firebase configuration
const firebaseConfig = {
	apiKey: 'AIzaSyAs2_BL-rbqMtzGRrOm2IzT33fP6ESK1-Q',
	authDomain: 'todoproject-c2084.firebaseapp.com',
	projectId: 'todoproject-c2084',
	storageBucket: 'todoproject-c2084.firebasestorage.app',
	messagingSenderId: '990514864365',
	appId: '1:990514864365:web:6ef4fd3a32fa6193c72ce4',
	databaseURL:
		'https://todoproject-c2084-default-rtdb.europe-west1.firebasedatabase.app/',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
