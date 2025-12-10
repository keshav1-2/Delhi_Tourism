import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4 shadow-xl">
        <CardContent className="pt-6 space-y-6">
          <div className="flex items-center gap-2 text-red-500">
            <AlertCircle className="h-6 w-6" />
            <h1 className="text-xl font-bold text-gray-900">Page Not Found</h1>
          </div>

          <p className="text-sm text-gray-600">
            The page you are looking for does not exist within the React app.
            If you are looking for the Delhi Tourism project:
          </p>

          <a href="/delhi-project/index.html" className="block">
            <Button className="w-full gap-2">
              Go to Delhi Tourism Site <ArrowRight className="h-4 w-4" />
            </Button>
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
