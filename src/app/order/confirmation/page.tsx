import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function OrderConfirmationPage() {
  return (
    <div className="flex items-center justify-center py-12">
        <Card className="w-full max-w-lg text-center">
            <CardHeader>
                <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                    <CheckCircle2 className="h-10 w-10 text-primary"/>
                </div>
                <CardTitle className="text-3xl font-headline mt-4">Order Placed Successfully!</CardTitle>
                <CardDescription className="text-lg">
                    Your delicious meal is on its way.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <p>You can track the status of your order in the "My Orders" section. A confirmation email has been sent to your address.</p>
                <div className="flex gap-4 justify-center">
                    <Button asChild>
                        <Link href="/">Order More Food</Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href="#">Track Order</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
