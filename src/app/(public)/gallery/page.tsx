export default function GalleryPage() {
    const images = [
        { id: 1, caption: "Food Distribution in slum areas", bg: "bg-red-100" },
        { id: 2, caption: "Medical Camp at Tharparkar", bg: "bg-blue-100" },
        { id: 3, caption: "School Opening Ceremony", bg: "bg-green-100" },
        { id: 4, caption: "Water Well Installation", bg: "bg-yellow-100" },
        { id: 5, caption: "Winter Relief Distribution", bg: "bg-purple-100" },
        { id: 6, caption: "Skill Development Workshop", bg: "bg-orange-100" },
    ];

    return (
        <div className="py-16 bg-white min-h-screen">
            <div className="container">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4">Our Impact in Pictures</h1>
                    <p className="text-gray-500">Glimpses of our work on the ground.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {images.map((img) => (
                        <div key={img.id} className="group relative aspect-square overflow-hidden rounded-xl bg-gray-100 cursor-pointer">
                            {/* Placeholder colored bg instead of real image */}
                            <div className={`w-full h-full ${img.bg} flex items-center justify-center text-4xl opacity-50 group-hover:scale-110 transition-transform duration-500`}>
                                📷
                            </div>
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                <p className="text-white font-medium">{img.caption}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
