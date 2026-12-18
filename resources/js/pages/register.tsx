export default function Register() {
    return (
        <>
            <div className="bg-gray-900 text-white flex flex-col justify-center items-center h-screen w-auto">
                <div>
                    <label htmlFor="username" className="block text-lg font-medium">
                        Register
                    </label>
                </div>
                <form method="POST" action="/register" className="bg-gray-800 flex flex-col gap-4 mt-4 p-8 border-white border rounded-lg">
                    <div>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Username"
                            className="no-highlight-input border-b" />
                    </div>
                    <div>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Email"
                            className="no-highlight-input border-b" />
                    </div>
                    <div>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Password"
                            className="no-highlight-input border-b" />
                    </div>
                    <div className="mt-4 flex justify-center">
                        <button type="submit" className="outlines p-2">Register</button>
                    </div>
                    <div className="flex flex-row justify-between">
                        <div>
                            <p>Don't have account yet?</p>
                            </div>
                        <div className="w-10 h-5 justify-center">
                            <a href="/login" className="outlines text-blue-500 outlines-menu p-2">Login</a>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
} 