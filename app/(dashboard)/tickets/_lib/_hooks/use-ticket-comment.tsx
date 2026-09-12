import { useAddComment } from "@/hooks/use-tickets";
import { useState } from "react";
import { toast } from "sonner";

export const useTicketComment = (ticketId: string) => {
  const [body, setBody] = useState("");
  // useAddComment invalidates the ticket query on success → fresh comments appear
  const addComment = useAddComment();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;

    addComment.mutate(
      { ticketId, body },
      {
        onSuccess: () => {
          toast.success("Comment added");
          setBody("");
        },
        onError: (err) =>
          toast.error(
            err instanceof Error ? err.message : "Failed to add comment",
          ),
      },
    );
  };

  return { body, setBody, addComment, handleSubmit };
};
