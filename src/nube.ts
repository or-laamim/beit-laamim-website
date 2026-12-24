/**
 * Única puerta a Firebase. Se carga con import() cuando hay una sesión abierta
 * o la persona inicia sesión, para que el modo invitado no descargue el SDK.
 */
import { initializeApp } from 'firebase/app';
import { initializeAuth, browserSessionPersistence, GoogleAuthProvider, browserPopupRedirectResolver, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, collection, deleteDoc, doc, getDoc, getDocsFromServer, onSnapshot, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = initializeAuth(app, { persistence: browserSessionPersistence });
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const entrarConGoogle = () => signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
export const salir = () => signOut(auth);
export { onAuthStateChanged, collection, deleteDoc, doc, getDoc, getDocsFromServer, onSnapshot, query, serverTimestamp, setDoc, updateDoc, where };
