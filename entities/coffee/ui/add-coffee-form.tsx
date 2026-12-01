"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import coffeeApi from "../services/coffee.services";

export function AddCoffeeForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleCreateCoffee = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const basePrice = String(formData.get("base_price") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const subcategory = String(formData.get("subcategory") ?? "").trim();

    if (!name || !basePrice) return;

    const created = await coffeeApi.createCoffee({
      name,
      base_price: Number(basePrice),
      description,
      subcategory,
      in_stock: true,
    });
    if (!created) return;

    setOpen(false);
    router.refresh();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="primary">Add Coffee</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleCreateCoffee}>
          <DialogHeader>
            <DialogTitle>Add Coffee</DialogTitle>
            <DialogDescription>Add a new drink to the database</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required />
            </Field>
            <Field>
              <Label htmlFor="base_price">Base price</Label>
              <Input id="base_price" name="base_price" type="number" step="0.01" min="0" required />
            </Field>
            <Field>
              <Label htmlFor="subcategory">Subcategory</Label>
              <Input id="subcategory" name="subcategory" />
            </Field>
            <Field>
              <Label htmlFor="description">Description</Label>
              <Input id="description" name="description" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" type="button">Cancel</Button>} />
            <Button type="submit" variant="primary">Add Coffee</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
