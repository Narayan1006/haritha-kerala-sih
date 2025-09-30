"use client";

import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { HeaderTag } from '@/lib/types';

export function useHeaderTags() {
  const [tags, setTags] = useState<HeaderTag[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'headerTags'), where('visible', '==', true));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const activeTags: HeaderTag[] = [];
      querySnapshot.forEach((doc) => {
        activeTags.push({ id: doc.id, ...doc.data() } as HeaderTag);
      });
      setTags(activeTags);
    });

    return () => unsubscribe();
  }, []);

  return tags;
}
