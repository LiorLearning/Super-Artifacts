import { Loader2 } from "lucide-react";

export const LoadingAssets = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-b p-4">
      <h1 className="text-2xl font-inter mb-4 text-center">
        Loading Game
      </h1>
      <Loader2 className="h-8 w-8 animate-spin text-gray-600" />


      <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');
          .font-inter {
            font-family: "Inter", sans-serif;
            font-weight: 700;
            font-style: normal;
          }
        `}</style>
    </div>
  );
}; 