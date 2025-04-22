<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\QuestionController;
use App\Http\Controllers\QuizController;
use App\Http\Controllers\RoundController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::middleware(['auth'])->group(function () {
    Route::get('/', function () {
        return Inertia::render('Home', [
            // 'canLogin' => Route::has('login'),
            // 'canRegister' => Route::has('register'),
            'laravelVersion' => Application::VERSION,
            'phpVersion' => PHP_VERSION,
        ]);
    });

    Route::get('/quiz', function () {
        return Inertia::render('Quiz');
    })->middleware(['auth', 'verified'])->name('quiz');

    Route::get('/admin', function () {
        return Inertia::render('Quiz');
    })->middleware(['auth', 'verified'])->name('quiz');


    Route::prefix('admin')->group(function () {
        Route::get('/dashboard', [QuizController::class, 'index'])->name('admin.dashboard');

        Route::get('/questions', [QuestionController::class, 'questions'])->name('admin.questions');
        Route::get('/questions/{id}', [QuestionController::class, 'edit'])->name('admin.questions.edit');

        Route::get('/rounds', [RoundController::class, 'index'])->name('admin.rounds');
    });
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
