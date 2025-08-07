"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
} from "../ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const formSchema = z.object({
  fecha: z.string().min(1, "Fecha es requerido"),
  horaIngreso: z.string().min(1, "Hora de ingreso es requerida"),
});

export function DataForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fecha: "",
      horaIngreso: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log("Form submitted with values:", values);
    // Aquí puedes manejar el envío del formulario
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="fecha"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fecha</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormDescription>La fecha actual.</FormDescription>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="horaIngreso"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Hora de Ingreso</FormLabel>
                <FormControl>
                  <Input type="time" {...field} />
                </FormControl>
                <FormDescription>La hora de ingreso del usuario.</FormDescription>
              </FormItem>
            )}
          />
        </div>
        <Button type="submit" className="w-full sm:w-auto">
          Enviar
        </Button>
      </form>
    </Form>
  );
}