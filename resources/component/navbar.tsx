export default function Navbar()
{
    return(
        <>
            <nav className="bg-gray-900 text-white p-4 flex flex-row justify-around w-full h-13">
                <div className="outlines outlines-menu"><a href="/">Home</a></div>
                <div className="outlines outlines-menu"><a href="/login">Login</a></div>
                <div className="outlines outlines-menu"><a href="/about">About</a></div>
            </nav>
        </>
    )
}