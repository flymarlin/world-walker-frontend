"use client";

import { useQuery } from "@tanstack/react-query";
import { getChallengeResolution } from "@/lib/api/client";

export function useResolution(challengeId: string) {
  return useQuery({
    queryKey: ["challenge-resolution", challengeId],
    queryFn: () => getChallengeResolution(challengeId),
    enabled: Boolean(challengeId)
  });
}
