"use client";

import { useEffect, useState } from "react";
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
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { editCoffeeSchema, type EditCoffeeSchema } from "../schema/coffee.schema";
import coffeeApi from "../services/coffee.services";
import { Coffee } from "../types/coffee.types";

export function EditCoffeeForm({ coffeeId }: { coffeeId: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [coffee, setCoffee] = useState<Coffee | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<EditCoffeeSchema>({
    resolver: zodResolver(editCoffeeSchema),
    defaultValues: {
      name: "",
      description: "",
      subcategory: "",
    },
  });

  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    const fetchCoffee = async () => {
      const fetchedCoffee = await coffeeApi.getCoffeeById(coffeeId);
      if (!fetchedCoffee || cancelled) return;
      setCoffee(fetchedCoffee);
      reset({
        name: fetchedCoffee.name,
        base_price: fetchedCoffee.base_price,
        description: fetchedCoffee.description,
        subcategory: fetchedCoffee.subcategory,
      });
    };
    fetchCoffee();

    return () => {
      cancelled = true;
    };
  }, [open, coffeeId, reset]);

  const handleUpdateCoffee = async (data: EditCoffeeSchema) => {
    try {
      const updated = await coffeeApi.updateCoffee(coffeeId, data);
      if (!updated) return;
      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="default" className="flex-1">Edit</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(handleUpdateCoffee)}>
          <DialogHeader>
            <DialogTitle>Edit Coffee</DialogTitle>
            <DialogDescription>Update this drink</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor={`name-${coffeeId}`}>Name</Label>
              <Input {...register("name")} id={`name-${coffeeId}`} required />
            </Field>
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
            <Field>
              <Label htmlFor={`base_price-${coffeeId}`}>Base price</Label>
              <Input
                {...register("base_price", { valueAsNumber: true })}
                id={`base_price-${coffeeId}`}
                type="number"
                step="0.01"
                min="0.01"
                required
              />
            </Field>
            {errors.base_price && <p className="text-red-500">{errors.base_price.message}</p>}
            <Field>
              <Label htmlFor={`subcategory-${coffeeId}`}>Subcategory</Label>
              <Input {...register("subcategory")} id={`subcategory-${coffeeId}`} />
            </Field>
            <Field>
              <Label htmlFor={`description-${coffeeId}`}>Description</Label>
              <Input {...register("description")} id={`description-${coffeeId}`} />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" type="button">Cancel</Button>} />
            <Button type="submit" variant="default" disabled={!coffee}>Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
