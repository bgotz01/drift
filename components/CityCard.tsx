interface CityCardProps {
    name: string;
    country: string;
    description: string;
    image: string;
    tags: string[];
    onClick?: () => void;
}

export default function CityCard({
    name,
    country,
    description,
    image,
    tags,
    onClick
}: CityCardProps) {
    return (
        <div
            className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
            onClick={onClick}
        >
            {/* Background Image */}
            <div className="relative h-48 overflow-hidden">
                <img
                    src={image}
                    alt={`${name}, ${country}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6">
                {/* City Name & Country */}
                <div className="mb-3">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
                    <p className="text-gray-600 text-sm">{country}</p>
                </div>

                {/* Description */}
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                    {description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                    {tags.slice(0, 3).map((tag, index) => (
                        <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-md hover:bg-gray-200 transition-colors"
                        >
                            {tag}
                        </span>
                    ))}
                    {tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs font-medium rounded-md">
                            +{tags.length - 3}
                        </span>
                    )}
                </div>
            </div>

            {/* Hover Effect Border */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/20 rounded-2xl transition-colors duration-300" />
        </div>
    );
}