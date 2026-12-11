"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
// Re-read server-side occupancy while the page is visible, without caching personal data.
export function AvailabilityRefresh() {
  const router=useRouter();
  useEffect(()=>{const timer=setInterval(()=>{if(document.visibilityState==='visible')router.refresh();},30000);return ()=>clearInterval(timer);},[router]);
  return null;
}
