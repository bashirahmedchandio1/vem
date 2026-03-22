import { XCircle, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CheckoutCancelPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12 text-center">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
            <XCircle className="h-12 w-12 text-rose-600 dark:text-rose-400" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Checkout Cancelled</h1>
          <p className="text-gray-500 text-lg">Your transaction was not completed. No charges were made to your account.</p>
        </div>

        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 p-6 rounded-[2rem] flex items-start gap-4 text-left">
            <AlertCircle className="h-6 w-6 text-amber-600 dark:text-amber-500 shrink-0" />
            <div>
                <p className="text-sm font-bold text-amber-800 dark:text-amber-400">Need help?</p>
                <p className="text-xs text-amber-700 dark:text-amber-500 mt-1 leading-relaxed">
                    If you experienced technical issues during checkout, please try again or contact our support team for assistance.
                </p>
            </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events">
                <Button className="w-full sm:w-auto h-12 bg-[#b00b31] hover:bg-[#900a28] rounded-xl text-white font-bold px-8">
                    Return to Events
                </Button>
            </Link>
            <Link href="/">
                <Button variant="outline" className="w-full sm:w-auto h-12 rounded-xl text-gray-600 font-bold border-gray-200 dark:border-gray-800 px-8">
                    Back Home
                </Button>
            </Link>
        </div>
      </div>
    </div>
  );
}
