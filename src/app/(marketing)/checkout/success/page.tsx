import { CheckCircle2, ArrowRight, Ticket } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function CheckoutSuccessPage(props: {
  searchParams: Promise<{ session_id: string; event_id: string }>;
}) {
  const searchParams = await props.searchParams;
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Payment Successful!</h1>
          <p className="text-gray-500 text-lg">Your ticket has been confirmed. Get ready for an amazing experience!</p>
        </div>

        <Card className="border-gray-100 dark:border-gray-800 shadow-xl bg-white dark:bg-slate-950 rounded-3xl overflow-hidden">
          <CardHeader className="bg-gray-50 dark:bg-slate-900/50 border-b border-gray-100 dark:border-gray-800 py-6">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-[#b00b31]">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="flex items-center gap-4 text-left">
                <div className="h-12 w-12 rounded-xl bg-[#b00b31]/5 flex items-center justify-center shrink-0">
                    <Ticket className="h-6 w-6 text-[#b00b31]" />
                </div>
                <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Transaction ID</p>
                    <p className="text-sm font-mono font-bold text-gray-900 dark:text-white truncate w-48">{searchParams.session_id}</p>
                </div>
            </div>

            <div className="h-px bg-gray-100 dark:bg-gray-800" />

            <div className="flex flex-col gap-4">
                <Link href={`/dashboard`} className="w-full">
                    <Button className="w-full h-12 bg-[#b00b31] hover:bg-[#900a28] rounded-xl text-white font-bold group">
                        Go to Dashboard
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </Link>
                <Link href="/tickets" className="w-full">
                    <Button variant="outline" className="w-full h-12 rounded-xl text-gray-600 font-bold border-gray-200 dark:border-gray-800">
                        View My Tickets
                    </Button>
                </Link>
            </div>
          </CardContent>
        </Card>

        <p className="text-gray-400 text-xs text-center">
            A confirmation email has been sent to your registered email address. 
            If you have any questions, please contact support.
        </p>
      </div>
    </div>
  );
}
