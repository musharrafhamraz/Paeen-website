'use client';

import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { getDocs, collection } from 'firebase/firestore';

export default function FirebaseDebug() {
  const [status, setStatus] = useState('Checking...');
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    const testFirebaseConnection = async () => {
      try {
        setStatus('Testing Firebase connection...');
        
        // Check if Firebase is initialized
        if (!db) {
          throw new Error('Firebase is not initialized');
        }

        // Test a simple Firestore query
        const testCollection = collection(db, 'participants');
        const querySnapshot = await getDocs(testCollection);
        
        const testData = [];
        querySnapshot.forEach((doc) => {
          testData.push({
            id: doc.id,
            ...doc.data()
          });
        });

        setData(testData);
        setStatus('Firebase connection successful!');
        setError(null);
      } catch (err) {
        console.error('Firebase connection test failed:', err);
        setError(err.message);
        setStatus('Firebase connection failed');
        setData(null);
      }
    };

    testFirebaseConnection();
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h3 className="text-lg font-semibold mb-2">Firebase Connection Test</h3>
      <p className="mb-2"><strong>Status:</strong> {status}</p>
      
      {error && (
        <div className="mb-2 p-2 bg-red-100 border border-red-300 rounded">
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {data && (
        <div className="mb-2">
          <strong>Data retrieved:</strong> {data.length} records
          <pre className="mt-2 p-2 bg-gray-200 rounded text-xs overflow-auto">
            {JSON.stringify(data.slice(0, 2), null, 2)}
          </pre>
        </div>
      )}
      
      <div className="text-xs text-gray-600">
        <p><strong>Environment check:</strong></p>
        <ul>
          <li>NEXT_PUBLIC_FIREBASE_API_KEY: {process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? '✅ Set' : '❌ Missing'}</li>
          <li>NEXT_PUBLIC_FIREBASE_PROJECT_ID: {process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ? '✅ Set' : '❌ Missing'}</li>
          <li>NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: {process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ? '✅ Set' : '❌ Missing'}</li>
          <li>NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: {process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ? '✅ Set' : '❌ Missing'}</li>
          <li>NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: {process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ? '✅ Set' : '❌ Missing'}</li>
          <li>NEXT_PUBLIC_FIREBASE_APP_ID: {process.env.NEXT_PUBLIC_FIREBASE_APP_ID ? '✅ Set' : '❌ Missing'}</li>
        </ul>
      </div>
    </div>
  );
}
