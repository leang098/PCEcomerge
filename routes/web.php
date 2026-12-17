<?php
use App\Http\Controllers;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::inertia('/login', 'login')->name('login');
Route::post('/login', [Controllers\AuthController::class, 'Login'])->name('login.store');

Route::inertia('/register', 'register')->name('register');
Route::post('/register', [Controllers\AuthController::class, 'Register'])->name('register.store');

