export default function Header({ logo, logoName }: {
    logo: string;
    logoName: string;
}) {
    return (
        <>
            <div className="flex justify-between p-10 bg-gray-800">
                <div>
                    <a href="/"><img src={logo} alt={logoName} className="logo w-15"/></a>
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-white"><a href="/">{logoName}</a></h1>
                </div>
            </div>
        </>
    );
}
