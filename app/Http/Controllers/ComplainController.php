<?php

namespace App\Http\Controllers;

use App\Models\Complain;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ComplainController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'complain' => ['required', 'string'],
        ]);

        Complains::create($validated);

        return back()->with('success', 'Your complaint was submitted.');
    }
}