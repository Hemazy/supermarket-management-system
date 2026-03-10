'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { toast } from '@/hooks/use-toast';

export function FirebaseErrorListener() {
  useEffect(() => {
    const handlePermissionError = (error: any) => {
      // For development overlay, we can throw the error to trigger the Next.js error screen
      // or show a detailed toast in production.
      console.error('Firebase Security Rules Error:', error);
      
      toast({
        variant: "destructive",
        title: "Security Permission Denied",
        description: `Operation ${error.context?.operation} at ${error.context?.path} was rejected by security rules.`,
      });

      // In development, we want to see the rich error overlay
      if (process.env.NODE_ENV === 'development') {
        // We throw it after a short delay to ensure the toast/logs are visible
        setTimeout(() => {
          throw error;
        }, 100);
      }
    };

    errorEmitter.on('permission-error', handlePermissionError);
    return () => errorEmitter.off('permission-error', handlePermissionError);
  }, []);

  return null;
}
