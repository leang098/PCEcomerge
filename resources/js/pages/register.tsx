export default function Register() {
    return (
        <>
            <div className="bg-gray-900 text-white flex flex-col justify-center items-center h-screen">
                <div>
                    <label htmlFor="username" className="block text-lg font-medium">
                        Register
                    </label>
                </div>
                <form method="POST" action="/register" className="flex flex-col gap-4 mt-4 p-8 border-white border rounded-lg">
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
                </form>
            </div>
        </>
    )
} 