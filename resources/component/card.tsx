export default function Card({ image, name, description, buttonText }: {
    image: string;
    name: string;
    description: string;
    buttonText: string;
}) {

    return (
        <>
            <div className="bg-gray-800 p-4 rounded-lg shadow-md h-50  flex flex-col items-center justify-center">
                <img src={image} alt={name} className="max-w-full max-h-full object-cover" />
            </div>
            <div>{name}</div>
            <div>{description}</div>
            <div>
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    {buttonText}
                </button>
            </div>
        </>
    );  
}