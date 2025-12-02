"use client";

import { useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Wand2, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateDescriptionAction, State } from '@/app/actions';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

type ProductEditDialogProps = {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    product: Product | null;
    categories: string[];
};

const formSchema = z.object({
    name: z.string().min(1, 'Product name is required'),
    category: z.string().min(1, 'Category is required'),
    price: z.coerce.number().min(0.01, 'Price must be positive'),
    stock: z.coerce.number().int().min(0, 'Stock cannot be negative'),
    unit: z.string().min(1, 'Unit is required'),
    keyFeatures: z.string().min(1, 'Key features are required to generate a description'),
    description: z.string(),
});

type FormData = z.infer<typeof formSchema>;

function AISubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" size="sm" variant="outline" disabled={pending}>
            {pending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Wand2 className="mr-2 h-4 w-4" />
            )}
            Generate with AI
        </Button>
    )
}

export function ProductEditDialog({ isOpen, setIsOpen, product, categories }: ProductEditDialogProps) {
    const { toast } = useToast();
    const initialState: State = { message: null, errors: {} };
    const [state, dispatch] = useFormState(generateDescriptionAction, initialState);

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: product?.name || '',
            category: product?.category || '',
            price: product?.price || 0,
            stock: product?.stock || 0,
            unit: product?.unit || '',
            keyFeatures: product?.keyFeatures || '',
            description: product?.description || '',
        },
    });

    useEffect(() => {
        if (product) {
            form.reset(product);
        } else {
            form.reset({
                name: '', category: '', price: 0, stock: 0, unit: '', keyFeatures: '', description: '',
            });
        }
    }, [product, form]);

    useEffect(() => {
        if (state.description) {
            form.setValue('description', state.description);
            toast({ title: 'Success', description: 'AI description has been generated.' });
        }
        if (state.message && state.errors) {
            toast({ variant: 'destructive', title: 'Error', description: state.message });
        }
    }, [state, form, toast]);

    const formRef = React.useRef<HTMLFormElement>(null);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle>{product ? 'Edit Product' : 'Add New Product'}</DialogTitle>
                    <DialogDescription>
                        {product ? 'Update the details of your product.' : 'Fill in the details for your new spice.'}
                    </DialogDescription>
                </DialogHeader>
                <form 
                    ref={formRef}
                    action={dispatch}
                    className="grid gap-4 py-4"
                >
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Name</Label>
                        <Input id="name" name="name" className="col-span-3" {...form.register('name')} />
                    </div>
                    {form.formState.errors.name && <p className="text-sm text-destructive col-start-2 col-span-3">{form.formState.errors.name.message}</p>}

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="category" className="text-right">Category</Label>
                        <Select name="category" onValueChange={(value) => form.setValue('category', value)} defaultValue={form.getValues('category')}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="price" className="text-right">Price ($)</Label>
                        <Input id="price" type="number" step="0.01" className="col-span-1" {...form.register('price')} />
                        <Label htmlFor="stock" className="text-right">Stock</Label>
                        <Input id="stock" type="number" className="col-span-1" {...form.register('stock')} />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="unit" className="text-right">Unit</Label>
                        <Input id="unit" placeholder="e.g., 100g, 1kg" className="col-span-3" {...form.register('unit')} />
                    </div>

                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="keyFeatures" className="text-right pt-2">Key Features</Label>
                        <Textarea id="keyFeatures" name="keyFeatures" placeholder="e.g., Organic, sun-dried, imported from Spain, high curcumin content..." className="col-span-3" {...form.register('keyFeatures')} />
                    </div>
                    {form.formState.errors.keyFeatures && <p className="text-sm text-destructive col-start-2 col-span-3">{form.formState.errors.keyFeatures.message}</p>}

                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="description" className="text-right pt-2">Description</Label>
                        <div className="col-span-3 space-y-2">
                             <Textarea id="description" className="min-h-[120px]" {...form.register('description')} />
                             <AISubmitButton />
                        </div>
                    </div>
                </form>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                    <Button type="button" onClick={() => formRef.current?.requestSubmit()}>Save changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
