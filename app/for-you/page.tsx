import { Navigation } from "@/components/Navigation";

export default function ForYouPage() {
    return (
        <div className="min-h-screen bg-[#0F1014] text-white">
            <Navigation />
            <div className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-6">For You</h1>
                <p className="text-gray-400">Personalized recommendations coming soon.</p>
            </div>
        </div>
    );
}
