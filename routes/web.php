<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

//General
Route::get('/', function () { return Inertia::render('Welcome'); })->name('home');
Route::get('/pdf', function () { return Inertia::render('PDFEditor'); })->name('pdf');

//Auth
Route::get('dashboard', function () { return Inertia::render('Dashboard'); })->middleware(['auth', 'verified'])->name('dashboard');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
