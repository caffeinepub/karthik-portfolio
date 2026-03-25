import { useMutation } from "@tanstack/react-query";
import type { ServiceType } from "../backend";
import { useActor } from "./useActor";

export function useSubmitContact() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      first: string;
      last: string;
      email: string;
      serviceType: ServiceType;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.submitContactForm(
        data.first,
        data.last,
        data.email,
        data.serviceType,
        data.message,
      );
    },
  });
}
