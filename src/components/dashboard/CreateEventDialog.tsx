"use client";

import { CalendarPlus } from "lucide-react";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createEventAction } from "@/app/actions/event";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type CreateEventDialogProps = {
  triggerLabel?: string;
  triggerClassName?: string;
  size?: "sm" | "default" | "lg";
};

const CreateEventDialog = ({
  triggerLabel = "Create Event",
  triggerClassName,
  size = "default",
}: CreateEventDialogProps) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await createEventAction(formData);
      if (result.error) {
        alert(result.error);
      } else {
        setIsOpen(false);
        router.push(`/events/${result.eventId}`);
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          size={size}
          className={[
            "bg-[#b00b31] text-white hover:bg-[#900a28]",
            triggerClassName,
          ].join(" ") || ""}
        >
          <CalendarPlus />
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="border-gray-200">
        <form action={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create a new event</DialogTitle>
            <DialogDescription>
              Set the basics and launch your event in minutes.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Event name</Label>
              <Input name="title" id="title" placeholder="Global Innovation Summit" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="date">Event date & time</Label>
              <Input name="date" id="date" type="datetime-local" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="format">Format</Label>
              <Input name="format" id="format" placeholder="Virtual conference" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={isPending} className="bg-[#b00b31] text-white hover:bg-[#900a28]">
              {isPending ? "Creating..." : "Continue setup"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateEventDialog;
