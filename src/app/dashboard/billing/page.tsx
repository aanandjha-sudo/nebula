import { PageHeader, PageHeaderDescription, PageHeaderHeading } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
    {
        name: "Free",
        price: "$0/mo",
        features: ["1 Project", "Basic AI Features", "Community Support"]
    },
    {
        name: "Pro",
        price: "$20/mo",
        features: ["Unlimited Projects", "Advanced AI Features", "Priority Support", "Custom Domains"]
    },
    {
        name: "Enterprise",
        price: "Contact Us",
        features: ["All Pro Features", "Dedicated Infrastructure", "SLA & 24/7 Support"]
    }
]

export default function BillingPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader>
        <PageHeaderHeading>Billing & Plans</PageHeaderHeading>
        <PageHeaderDescription>
          Manage your subscription and view your billing history.
        </PageHeaderDescription>
      </PageHeader>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {plans.map(plan => (
            <Card key={plan.name} className="flex flex-col">
                <CardHeader>
                    <CardTitle>{plan.name}</CardTitle>
                    <CardDescription className="text-4xl font-bold">{plan.price}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                    <ul className="space-y-2">
                        {plan.features.map(feature => (
                            <li key={feature} className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-green-500" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">
                        {plan.name === "Free" ? "Current Plan" : "Upgrade"}
                    </Button>
                </CardFooter>
            </Card>
        ))}
      </div>
    </div>
  );
}
