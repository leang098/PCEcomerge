<?php

namespace App\Http\Controllers;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
class AuthController extends Controller
{
    //handle login
    public function Login(Request $request): RedirectResponse
    {
        $credentials = $request->validate(['email' => ['required', 'email'], 'password' => ['required', 'string']]);
    
    if(!Auth::attempt($credentials))
        {
            return back()
            ->withErrors(['email' => 'Invalid credentials'])
            ->onlyInput('email');
        }
        $request->session()->regenerate();
        return redirect()->intended('/');
    }
    public function Register(Request $request): RedirectResponse
    {
        $request->validate([
            'username' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'string', 'min:8'],
        ]);
        $user = new \App\Models\User();
        $user->name = $request->input('username');
        $user->email = $request->input('email');
        $user->password = bcrypt($request->input('password'));
        $user->save();
        Auth::login($user);
        return redirect()->intended('/');
    }
}
