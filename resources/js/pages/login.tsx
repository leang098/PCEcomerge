export default function Login()
{
    return (
        <div className="bg-gray-900 text-white flex flex-col justify-center items-center h-screen">
            <div>
                <label htmlFor="username">Login</label>
            </div>

            {/* login form */}
            <div className="border border-white rounded-lg bg-gray-800">
                <form method="POST" action="/login" className="
                flex flex-col gap-4 p-8">
                    <div className="flex justify-center border-b border-white ">
                        <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        placeholder="email" 
                        className="no-highlight-input" />

                    </div>
                    <div className="flex justify-center border-b border-white">
                        <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        placeholder="Password" 
                        className="no-highlight-input"   />
                    </div>
                    <div className="flex justify-center border-white pt-4">
                        <button type="submit" className="outlines p-2">Login</button>
                    </div>
                </form>
                </div>
        </div>
    );
}