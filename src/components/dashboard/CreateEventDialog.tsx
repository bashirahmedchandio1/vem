"use client";

import { CalendarPlus } from "lucide-react";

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
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          size={size}
          className={[
            "bg-[#b00b31] text-white hover:bg-[#900a28]",
            triggerClassName,
          ].join(" ")}
        >
          <CalendarPlus />
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="border-gray-200">
        <DialogHeader>
          <DialogTitle>Create a new event</DialogTitle>
          <DialogDescription>
            Set the basics and launch your event in minutes.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="event-name">Event name</Label>
            <Input id="event-name" placeholder="Global Innovation Summit" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="event-date">Event date</Label>
            <Input id="event-date" placeholder="June 24, 2026" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="event-format">Format</Label>
            <Input id="event-format" placeholder="Virtual conference" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button className="bg-[#b00b31] text-white hover:bg-[#900a28]">
            Continue setup
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateEventDialog;
