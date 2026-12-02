import { useEffect, useState } from 'react';
import { ItineraryItem } from '../types';
import { DEFAULT_ITINERARIES } from '../data/defaultItineraries';
import { subscribeItineraries } from '../services/itinerariesService';

export function useAllItineraries() {
  const [items, setItems] = useState<ItineraryItem[]>(() =>
    [...DEFAULT_ITINERARIES].sort((a, b) =>
      a.title.localeCompare(b.title, 'pt-BR')
    )
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeItineraries(
      (allItems, isEmptyInFirestore) => {
        if (isEmptyInFirestore) {
          setItems(
            [...DEFAULT_ITINERARIES].sort((a, b) =>
              a.title.localeCompare(b.title, 'pt-BR')
            )
          );
        } else {
          setItems(allItems);
        }
        setLoading(false);
      },
      () => {
        setItems(
          [...DEFAULT_ITINERARIES].sort((a, b) =>
            a.title.localeCompare(b.title, 'pt-BR')
          )
        );
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { items, loading };
}
