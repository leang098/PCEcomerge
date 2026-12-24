<?php
use App\Http\Controllers;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ComplainController;
Route::inertia('/', 'welcome')->name('home');

Route::inertia('/login', 'login')->name('login');
Route::post('/login', [Controllers\AuthController::class, 'Login'])->name('login.store');

Route::inertia('/register', 'register')->name('register');
Route::post('/register', [Controllers\AuthController::class, 'Register'])->name('register.store');

Route::inertia('/about','about')->name('about');
Route::post('/complain', [ComplainController::class, 'store'])
    ->name('complain.store');

Route::post('/logout', [Controllers\AuthController::class, 'logout'])->name('logout');


Route::get('/complain', [Controllers\AuthController::class, 'getComplain'])->name('getComplain');
